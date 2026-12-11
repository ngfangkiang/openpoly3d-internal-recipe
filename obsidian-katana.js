// Asset: obsidian_katana | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi volcanic obsidian katana with curved faceted blade, sculpted tsuba, magma core & skinned sageo tassel.
// Rig: handheld_showcase | Pivot: grip-center ([0,0,0]) | Tip: +Y | Cutting Edge: +Z | Spine: -Z

export const meta = {
    id: 'obsidian_katana',
    name: 'Obsidian Katana',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'katana', 'sword', 'obsidian', 'volcanic', 'samurai', 'assassin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.68, max: 1.04, step: 0.06 },
        tsubaWidth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        bladeTrim: { type: 'select', group: 'structure', default: 'crystals_and_tassel', options: ['clean_stealth', 'tassel_only', 'crystals_only', 'crystals_and_tassel'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Volcanic Shogun Katana', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.86, tsubaWidth: 0.24, bladeTrim: 'crystals_and_tassel', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Obsidian Wakizashi', values: { rarity: 'rare', accentColor: '', bladeLength: 0.68, tsubaWidth: 0.18, bladeTrim: 'clean_stealth', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Magma Odachi', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.04, tsubaWidth: 0.32, bladeTrim: 'crystals_and_tassel', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Void Eclipse Katana', values: { rarity: 'epic', accentColor: '#A371F7', bladeLength: 0.90, tsubaWidth: 0.26, bladeTrim: 'crystals_and_tassel', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cinder Fang Blade', values: { rarity: 'epic', accentColor: '#FF5A1F', bladeLength: 0.80, tsubaWidth: 0.30, bladeTrim: 'crystals_only', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_tanto_dagger', 'oni_samurai_mask', 'volcanic_blade_stand', 'crimson_lacquer_scabbard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.68, 1.04, 0.86);
    const tsubaWidth = clamp(options.tsubaWidth, 0.18, 0.32, 0.24);
    const bladeTrim = pick(options.bladeTrim, ['clean_stealth', 'tassel_only', 'crystals_only', 'crystals_and_tassel'], 'crystals_and_tassel');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    const hasSpineCrystals = bladeTrim === 'crystals_only' || bladeTrim === 'crystals_and_tassel';
    const hasPommelTassel = bladeTrim === 'tassel_only' || bladeTrim === 'crystals_and_tassel';

    setAppliedOptions({ rarity, accentColor, bladeLength, tsubaWidth, bladeTrim, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { obsidian: '#252B36', iron: '#3E4654', guard: '#A8B4C2', grip: '#323846', tassel: '#2F6FD6', ember: '#00E5FF' },
        epic: { obsidian: '#221C2E', iron: '#363044', guard: '#7A649E', grip: '#34223B', tassel: '#8B4CE6', ember: '#A371F7' },
        legendary: { obsidian: '#1C1E26', iron: '#343842', guard: '#D4A24C', grip: '#4A2622', tassel: '#C93B4B', ember: '#FF6B2B' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        gripLen: 0.27 * S,
        rGrip: 0.023 * S,
        tsubaW: tsubaWidth * S,
        tsubaX: tsubaWidth * 0.82 * S,
        tsubaThickY: 0.030 * S,
        habakiH: 0.088 * S,
        habakiW: 0.126 * S,
        habakiX: 0.056 * S,
        bladeLen: bladeLength * S,
        bladeEdgeZ: 0.056 * S,
        bladeSpineZ: -0.044 * S,
        bladeThickX: 0.038 * S,
        soriDepth: 0.095 * S * (bladeLength / 0.86),
        rCore: 0.030 * S,
        rRivet: 0.010 * S,
        rRing: 0.021 * S,
        hasSpineCrystals,
        hasPommelTassel
    });

    const matObsidian = makeMat('mat_katana_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.16, metalness: 0.46, hdrMetalness: 0.78, weathering: 'subtle'
    });
    const matIron = makeMat('mat_katana_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, weathering: roleProfile.weatheringPreset
    });
    const matGuard = makeMat('mat_katana_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_katana_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_katana_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_katana_ember', 'emissive_core', {
        color: emberHex, roughness: 0.10, metalness: 0.12,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.45,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_katana_obsidian) matByName.mat_katana_obsidian.color.set(p.obsidian);
        if (matByName.mat_katana_iron) matByName.mat_katana_iron.color.set(p.iron);
        if (matByName.mat_katana_guard) matByName.mat_katana_guard.color.set(p.guard);
        if (matByName.mat_katana_grip) matByName.mat_katana_grip.color.set(p.grip);
        if (matByName.mat_katana_tassel) matByName.mat_katana_tassel.color.set(p.tassel);
        if (matByName.mat_katana_ember) {
            matByName.mat_katana_ember.color.set(g);
            setDayEmissive(matByName.mat_katana_ember, g, 0.45);
            setNightEmissive(matByName.mat_katana_ember, g, 1.65);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matEmber }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'katana_tsuka'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const menukiGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.036 * S, 0.022 * S, 0.004 * S, 2, 2.4));
    for (const [idx, sx] of [-1, 1].entries()) {
        const menuki = makeMesh(`katana_menuki_${idx === 0 ? 'r' : 'l'}`, menukiGeo, matGuard);
        menuki.position.set(sx * (L.rGrip + 0.005 * S), (idx === 0 ? -0.028 : 0.032) * S, 0);
        animGroup.add(menuki);
    }
    menukiGeo.dispose();

    const kashiraGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGrip * 2.35, 0.024 * S, L.rGrip * 2.55, 0.008 * S, 2, 2.5));
    const kashira = markNamedPart(makeMesh('katana_kashira_cap', kashiraGeo, matIron));
    kashira.position.set(0, gripRes.pommelBottomY + 0.012 * S, 0);
    animGroup.add(kashira);
    kashiraGeo.dispose();

    const seppaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.habakiX * 1.15, 0.014 * S, L.habakiW * 1.06, 0.005 * S, 2, 2.4));
    const seppaLower = makeMesh('katana_seppa_lower', seppaGeo, matIron);
    seppaLower.position.set(0, gripRes.topY + 0.008 * S, 0);
    animGroup.add(seppaLower);

    const tsubaY = gripRes.topY + 0.026 * S;
    const tx = L.tsubaX * 0.5;
    const tz = L.tsubaW * 0.5;
    const tsubaPts = [
        [-tx * 0.55, -tz], [tx * 0.55, -tz], [tx, -tz * 0.52], [tx, tz * 0.52],
        [tx * 0.55, tz], [-tx * 0.55, tz], [-tx, tz * 0.52], [-tx, -tz * 0.52]
    ];
    const tsubaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tsubaPts, L.tsubaThickY, 0.007 * S, {
        axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.14);
    const tsubaMesh = markNamedPart(makeMesh('katana_tsuba_guard', tsubaGeo, matGuard));
    tsubaMesh.position.set(0, tsubaY, 0);
    animGroup.add(tsubaMesh);
    tsubaGeo.dispose();

    const seppaUpper = makeMesh('katana_seppa_upper', seppaGeo, matIron);
    seppaUpper.position.set(0, tsubaY + L.tsubaThickY * 0.5 + 0.006 * S, 0);
    animGroup.add(seppaUpper);
    seppaGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.tsubaThickY * 1.24, 0.036 * S, 0.009 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const bossCoords = [
        [0, tz * 0.88], [0, -tz * 0.88], [tx * 0.86, 0], [-tx * 0.86, 0]
    ];
    for (const [i, [bx, bz]] of bossCoords.entries()) {
        const boss = makeMesh(`tsuba_rim_boss_${i}`, bossGeo, matIron);
        boss.position.set(bx, tsubaY, bz);
        animGroup.add(boss);
        const riv = makeMesh(`tsuba_rim_rivet_${i}`, rivetGeo, matGuard);
        riv.position.set(bx * 0.92, tsubaY + L.tsubaThickY * 0.56, bz * 0.92);
        animGroup.add(riv);
    }
    bossGeo.dispose();
    rivetGeo.dispose();

    const habakiY = tsubaY + L.tsubaThickY * 0.5 + L.habakiH * 0.5 + 0.008 * S;
    const habakiGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.habakiX, L.habakiH, L.habakiW, 0.011 * S, 2, 2.4, 0.88), 0.12);
    const habaki = markNamedPart(makeMesh('katana_habaki_collar', habakiGeo, matIron));
    habaki.position.set(0, habakiY, 0);
    animGroup.add(habaki);
    habakiGeo.dispose();

    const crestMat = makeCanvasDecal('mat_katana_kamon', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.obsidian;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = emberHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.72, h * 0.52);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.28, h * 0.52);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.obsidian;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.52, w * 0.10, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.34 });
    mountSurfaceDecal('katana_habaki_crest_l', habaki, crestMat, [0.056 * S, 0.056 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('katana_habaki_crest_r', habaki, crestMat, [0.056 * S, 0.056 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const coreZ = tz * 0.58;
    const bezelGeo = new THREE.TorusGeometry(L.rCore * 1.15, 0.007 * S, 8, 16);
    const coreBezel = makeMesh('katana_core_bezel', bezelGeo, matGuard);
    coreBezel.position.set(0, tsubaY + 0.018 * S, coreZ);
    coreBezel.rotation.x = Math.PI * 0.5;
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, tsubaY + 0.024 * S, coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.16);
    corePivot.add(makeMesh('obsidian_core_gem', gemGeo, matEmber, false));
    gemGeo.dispose();

    const bladeBaseY = habakiY + L.habakiH * 0.36;
    const evalSori = (t) => -L.soriDepth * t * t;
    const evalEdgeZ = (t) => {
        const sori = evalSori(t);
        if (t <= 0.82) {
            const taper = 1.0 - 0.18 * (t / 0.82);
            return sori + L.bladeEdgeZ * taper;
        }
        const kt = (t - 0.82) / 0.18;
        const shoulderZ = evalSori(0.82) + L.bladeEdgeZ * 0.82;
        const tipZ = evalSori(1.0) + L.bladeSpineZ * 0.42;
        return shoulderZ + (tipZ - shoulderZ) * (kt * kt);
    };
    const evalSpineZ = (t) => evalSori(t) + L.bladeSpineZ * (1.0 - 0.58 * t);

    const bladePts = [];
    const steps = 10;
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        bladePts.push([evalEdgeZ(t), t * L.bladeLen]);
    }
    for (let i = steps - 1; i >= 0; i--) {
        const t = i / steps;
        bladePts.push([evalSpineZ(t), t * L.bladeLen]);
    }

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.011 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.18);
    const bladeMesh = markNamedPart(makeMesh('obsidian_blade_main', bladeGeo, matObsidian));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spinePts = [];
    const spineRadii = [];
    for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        spinePts.push([0, bladeBaseY + t * L.bladeLen * 0.96, evalSpineZ(t * 0.96) + 0.008 * S]);
        spineRadii.push(L.bladeThickX * (0.58 - 0.24 * t));
    }
    const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube(spinePts, spineRadii, 16, 8, {
        profile: 'd_trim', normalHint: [0, 0, -1], capEnds: true
    }), 0.14);
    const spineMesh = markNamedPart(makeMesh('obsidian_spine_mune', spineGeo, matIron));
    animGroup.add(spineMesh);
    spineGeo.dispose();

    for (const [idx, sx] of [-1, 1].entries()) {
        const veinPts = [];
        const veinRadii = [];
        for (let i = 0; i <= 7; i++) {
            const t = 0.06 + (i / 7) * 0.76;
            const zMid = evalSpineZ(t) * 0.35 + evalEdgeZ(t) * 0.65;
            veinPts.push([sx * (L.bladeThickX * 0.49), bladeBaseY + t * L.bladeLen, zMid]);
            veinRadii.push(0.007 * S * (1.0 - 0.35 * (i / 7)));
        }
        const veinGeo = makeTaperedTube(veinPts, veinRadii, 14, 6, { profile: 'ribbon', aspect: 0.55, normalHint: [sx, 0, 0], capEnds: true });
        animGroup.add(makeMesh(`obsidian_hamon_vein_${idx === 0 ? 'r' : 'l'}`, veinGeo, matEmber, false));
        veinGeo.dispose();
    }

    if (L.hasSpineCrystals) {
        const shardBaseGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), 0.16);
        const shardFracs = [0.14, 0.28, 0.44, 0.60];
        for (const [i, t] of shardFracs.entries()) {
            const sc = 1.05 - i * 0.14;
            const shard = makeMesh(`obsidian_spine_shard_${i}`, shardBaseGeo, i % 2 === 0 ? matObsidian : matEmber, i % 2 === 0);
            shard.position.set(0, bladeBaseY + t * L.bladeLen, evalSpineZ(t) - 0.008 * S);
            shard.scale.set(0.65 * sc, 1.95 * sc, 0.85 * sc);
            shard.rotation.x = -0.58 - i * 0.06;
            animGroup.add(shard);
        }
        shardBaseGeo.dispose();
    }

    if (L.hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('katana_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('katana_sageo_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.012 * S], [0.014 * S, -0.142 * S, -0.020 * S]
        ], [0.015 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    const tipY = bladeBaseY + L.bladeLen;
    const tipZ = evalEdgeZ(1.0);
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, tipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_katana_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}