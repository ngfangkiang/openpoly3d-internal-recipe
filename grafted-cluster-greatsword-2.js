// Asset: grafted_cluster_greatsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Massive two-handed grafted greatsword with forged cluster blades, fused hilts, shackles, and ember core.
export const meta = {
    id: 'grafted_cluster_greatsword',
    name: 'Grafted Cluster Greatsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'greatsword', 'grafted', 'dark_fantasy', 'veteran', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.94, min: 0.74, max: 1.14, step: 0.08 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.38, min: 0.30, max: 0.48, step: 0.04 },
        clusterDensity: { type: 'select', group: 'structure', default: 'standard', options: ['sparse', 'standard', 'massive'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oathbound Grafted Blade', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.94, guardWidth: 0.38, clusterDensity: 'standard', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ironbound Bastard Sword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.74, guardWidth: 0.30, clusterDensity: 'sparse', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Colossus Hundred-Blade', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.14, guardWidth: 0.48, clusterDensity: 'massive', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cinderforged Nightblade', values: { rarity: 'epic', accentColor: '#FF6B00', bladeLength: 0.98, guardWidth: 0.38, clusterDensity: 'standard', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Broad Siege Cleaver', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.86, guardWidth: 0.46, clusterDensity: 'massive', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['forged_iron_tower_shield', 'oathbound_knight_helmet', 'cinder_forge_anvil', 'shackled_war_greataxe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeDiamondBlade, makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.74, 1.14, 0.94);
    const guardWidth = clamp(options.guardWidth, 0.30, 0.48, 0.38);
    const clusterDensity = pick(options.clusterDensity, ['sparse', 'standard', 'massive'], 'standard');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, clusterDensity, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#BCC7D4', grafted: '#8E9AA8', guard: '#7D8794', core: '#343A44', grip: '#4F3524', tassel: '#3B5C8A', glow: '#38B6FF' },
        epic: { blade: '#C2C9D6', grafted: '#7C748C', guard: '#6A5B82', core: '#2A2B36', grip: '#3F2C38', tassel: '#7D3C5E', glow: '#C46CFF' },
        legendary: { blade: '#D4DCE4', grafted: '#9EA8B4', guard: '#C99848', core: '#32363E', grip: '#5A3A22', tassel: '#B8343F', glow: '#FF8C2B' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasMidCluster = clusterDensity !== 'sparse';
    const hasMassiveCluster = clusterDensity === 'massive';
    const hasPommelTassel = clusterDensity !== 'sparse';

    const L = strictLayout({
        S,
        gripLen: 0.30 * S,
        rGrip: 0.026 * S,
        guardW: guardWidth * S,
        guardH: 0.105 * S,
        guardThickX: 0.078 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.165 * S,
        bladeWShoulder: 0.215 * S,
        bladeThickX: 0.062 * S,
        rRivet: 0.012 * S,
        rPommelRing: 0.022 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGrafted = makeMat('mat_wpn_grafted', 'metal_hardware', { color: pal.grafted, roughness: 0.29, metalness: 0.52, hdrMetalness: 0.86 });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', { color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_grafted) matByName.mat_wpn_grafted.color.set(p.grafted);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.35);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const guardY = gripRes.topY + 0.028 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.036 * S], [-hw * 0.72, -0.030 * S], [0, -0.052 * S],
        [hw * 0.72, -0.030 * S], [hw, 0.036 * S], [hw * 0.88, 0.072 * S],
        [hw * 0.36, 0.044 * S], [0, 0.068 * S], [-hw * 0.36, 0.044 * S], [-hw * 0.88, 0.072 * S]
    ], L.guardThickX, 0.013 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.90, 0.135 * S, L.bladeWBase * 1.18, 0.015 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.078 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const guardFangGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.14 * S, 0.044 * S, 0.038 * S, 0.024 * S, 0.36), 0.14);
    for (const sz of [-1, 1]) {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.76, 0.054 * S, 0.052 * S, 0.013 * S, 2, 2.5));
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, capGeo, matCore);
        cap.position.set(0, guardY + 0.040 * S, sz * (hw - 0.014 * S));
        animGroup.add(cap);
        capGeo.dispose();

        const fang = makeMesh(`guard_fang_${sz > 0 ? 'f' : 'b'}`, guardFangGeo, matGrafted);
        fang.position.set(0, guardY + 0.046 * S, sz * (hw * 0.82));
        fang.rotation.set(sz * 0.42, 0, 0);
        animGroup.add(fang);

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.012 * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    guardFangGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.25, h * 0.22);
        ctx2d.lineTo(w * 0.75, h * 0.78);
        ctx2d.moveTo(w * 0.75, h * 0.22);
        ctx2d.lineTo(w * 0.25, h * 0.78);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.082 * S, 0.082 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.082 * S, 0.082 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bladeBaseY = guardY + 0.095 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.72, L.bladeLen * 0.62, L.bladeWBase * 0.44, 0.011 * S, 2, 2.4));
    const spineMesh = markNamedPart(makeMesh('grafted_spine_core', spineGeo, matCore));
    spineMesh.position.set(0, bladeBaseY + L.bladeLen * 0.31, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const graftedEdgeSpecs = [
        { id: 'lower_f', yFrac: 0.05, zSign: 1, xOff: 0.012, len: 0.34, wB: 0.068, wS: 0.058, tX: 0.026, rx: 0.24, ry: 0.08, rz: -0.06, mat: matGrafted },
        { id: 'lower_b', yFrac: 0.08, zSign: -1, xOff: -0.012, len: 0.32, wB: 0.066, wS: 0.054, tX: 0.026, rx: -0.22, ry: -0.08, rz: 0.06, mat: matGrafted },
        { id: 'flank_l', yFrac: 0.14, zSign: 0.35, xOff: 0.024, len: 0.38, wB: 0.062, wS: 0.052, tX: 0.024, rx: 0.08, ry: 0.14, rz: -0.14, mat: matBlade },
        { id: 'flank_r', yFrac: 0.18, zSign: -0.35, xOff: -0.024, len: 0.36, wB: 0.062, wS: 0.050, tX: 0.024, rx: -0.10, ry: -0.14, rz: 0.14, mat: matBlade },
        { id: 'mid_f', yFrac: 0.28, zSign: 1, xOff: -0.010, len: 0.36, wB: 0.072, wS: 0.060, tX: 0.026, rx: 0.19, ry: -0.06, rz: 0.05, mat: matBlade },
        { id: 'mid_b', yFrac: 0.31, zSign: -1, xOff: 0.010, len: 0.35, wB: 0.070, wS: 0.058, tX: 0.026, rx: -0.21, ry: 0.06, rz: -0.05, mat: matGrafted }
    ];

    if (hasMidCluster) {
        graftedEdgeSpecs.push(
            { id: 'upper_f', yFrac: 0.48, zSign: 1, xOff: 0.014, len: 0.30, wB: 0.064, wS: 0.052, tX: 0.024, rx: 0.16, ry: 0.05, rz: -0.04, mat: matGrafted },
            { id: 'upper_b', yFrac: 0.51, zSign: -1, xOff: -0.014, len: 0.29, wB: 0.062, wS: 0.050, tX: 0.024, rx: -0.17, ry: -0.05, rz: 0.04, mat: matBlade },
            { id: 'crest_l', yFrac: 0.40, zSign: -0.25, xOff: 0.022, len: 0.32, wB: 0.056, wS: 0.046, tX: 0.022, rx: -0.06, ry: 0.10, rz: -0.10, mat: matGrafted },
            { id: 'crest_r', yFrac: 0.44, zSign: 0.25, xOff: -0.022, len: 0.31, wB: 0.056, wS: 0.046, tX: 0.022, rx: 0.06, ry: -0.10, rz: 0.10, mat: matBlade }
        );
    }

    if (hasMassiveCluster) {
        graftedEdgeSpecs.push(
            { id: 'crown_f', yFrac: 0.66, zSign: 1, xOff: -0.008, len: 0.25, wB: 0.058, wS: 0.046, tX: 0.022, rx: 0.13, ry: -0.04, rz: 0.04, mat: matBlade },
            { id: 'crown_b', yFrac: 0.68, zSign: -1, xOff: 0.008, len: 0.24, wB: 0.056, wS: 0.044, tX: 0.022, rx: -0.14, ry: 0.04, rz: -0.04, mat: matGrafted },
            { id: 'shoulder_l', yFrac: 0.24, zSign: 0.72, xOff: 0.026, len: 0.28, wB: 0.058, wS: 0.048, tX: 0.022, rx: 0.28, ry: 0.16, rz: -0.15, mat: matGrafted },
            { id: 'shoulder_r', yFrac: 0.26, zSign: -0.72, xOff: -0.026, len: 0.28, wB: 0.058, wS: 0.048, tX: 0.022, rx: -0.28, ry: -0.16, rz: 0.15, mat: matBlade }
        );
    }

    for (const spec of graftedEdgeSpecs) {
        const gGeo = bakeConvexEdgeHighlight(makeDiamondBlade(
            spec.len * S, spec.wB * S, spec.wS * S, spec.tX * S, 0.32
        ), 0.14);
        const gMesh = makeMesh(`grafted_blade_${spec.id}`, gGeo, spec.mat);
        const zBase = spec.zSign * (L.bladeWBase * 0.42);
        gMesh.position.set(spec.xOff * S, bladeBaseY + L.bladeLen * spec.yFrac, zBase);
        gMesh.rotation.set(spec.rx, spec.ry, spec.rz);
        animGroup.add(gMesh);
        gGeo.dispose();
    }

    const fusedHilts = [
        { id: 'lower_f', yFrac: 0.11, zSign: 1, xOff: 0.020, rx: 0.46, rz: -0.18 },
        { id: 'lower_b', yFrac: 0.15, zSign: -1, xOff: -0.020, rx: -0.44, rz: 0.18 }
    ];
    if (hasMidCluster) {
        fusedHilts.push(
            { id: 'mid_l', yFrac: 0.34, zSign: 0.68, xOff: 0.024, rx: 0.36, rz: -0.28 },
            { id: 'mid_r', yFrac: 0.38, zSign: -0.68, xOff: -0.024, rx: -0.36, rz: 0.28 }
        );
    }
    if (hasMassiveCluster) {
        fusedHilts.push(
            { id: 'upper_f', yFrac: 0.55, zSign: 0.78, xOff: -0.018, rx: 0.32, rz: 0.22 },
            { id: 'upper_b', yFrac: 0.58, zSign: -0.78, xOff: 0.018, rx: -0.32, rz: -0.22 }
        );
    }

    const miniGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.105 * S, 0.006 * S, 2, 2.4));
    const miniStubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.072 * S, 0.024 * S, 0.006 * S, 2, 2.4));
    for (const hSpec of fusedHilts) {
        const yPos = bladeBaseY + L.bladeLen * hSpec.yFrac;
        const zPos = hSpec.zSign * (L.bladeWBase * 0.48);
        const mGuard = makeMesh(`fused_hilt_guard_${hSpec.id}`, miniGuardGeo, matGuard);
        mGuard.position.set(hSpec.xOff * S, yPos, zPos);
        mGuard.rotation.set(hSpec.rx, 0, hSpec.rz);
        animGroup.add(mGuard);

        const mStub = makeMesh(`fused_hilt_stub_${hSpec.id}`, miniStubGeo, matGrip);
        mStub.position.set(hSpec.xOff * S, yPos - 0.028 * S, zPos + hSpec.zSign * 0.022 * S);
        mStub.rotation.set(hSpec.rx, 0, hSpec.rz);
        animGroup.add(mStub);
    }
    miniGuardGeo.dispose();
    miniStubGeo.dispose();

    const shackleLevels = hasMassiveCluster ? [0.16, 0.36, 0.56] : [0.18, 0.42];
    for (const [idx, yFrac] of shackleLevels.entries()) {
        const bandW = L.bladeWBase * (1.28 - yFrac * 0.22);
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.46, 0.044 * S, bandW, 0.010 * S, 2, 2.5));
        const band = markNamedPart(makeMesh(`shackle_band_${idx + 1}`, bandGeo, matCore));
        band.position.set(0, bladeBaseY + L.bladeLen * yFrac, 0);
        animGroup.add(band);
        bandGeo.dispose();

        for (const sx of [-1, 1]) {
            const bRiv = makeMesh(`shackle_rivet_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matGuard);
            bRiv.position.set(sx * (L.bladeThickX * 0.74), bladeBaseY + L.bladeLen * yFrac, 0);
            animGroup.add(bRiv);
        }
    }
    rivetGeo.dispose();

    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(L.rPommelRing, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.008 * S, -0.072 * S, -0.010 * S], [0.014 * S, -0.145 * S, -0.016 * S]
        ], [0.016 * S, 0.024 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.105 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}