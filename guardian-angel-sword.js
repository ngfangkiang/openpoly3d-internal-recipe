// Asset: guardian_angel_sword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-Layer Angelic Paladin Greatsword: Sculpted Wing Crossguard, Faceted Blade, Halo Ring & Skinned Silk Ribbon

export const meta = {
    id: 'guardian_angel_sword',
    name: 'Guardian Angel Sword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'greatsword', 'angel', 'paladin', 'celestial', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.90, min: 0.70, max: 1.10, step: 0.08 },
        wingSpan: { type: 'number', group: 'proportion', default: 0.42, min: 0.30, max: 0.54, step: 0.06 },
        angelicTier: { type: 'select', group: 'structure', default: 'seraph', options: ['cherub', 'guardian', 'seraph'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Seraph Guardian Blade', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.90, wingSpan: 0.42, angelicTier: 'seraph', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cherub Shortblade', values: { rarity: 'rare', accentColor: '', bladeLength: 0.70, wingSpan: 0.30, angelicTier: 'cherub', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Archangel Greatsword', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.10, wingSpan: 0.54, angelicTier: 'seraph', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Vigil Blade', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.94, wingSpan: 0.44, angelicTier: 'seraph', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Templar Wingblade', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.82, wingSpan: 0.48, angelicTier: 'guardian', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['guardian_angel_wings', 'seraph_aegis_shield', 'celestial_paladin_knight', 'sanctuary_relic_chest'],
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
    const bladeLength = clamp(options.bladeLength, 0.70, 1.10, 0.90);
    const wingSpan = clamp(options.wingSpan, 0.30, 0.54, 0.42);
    const angelicTier = pick(options.angelicTier, ['cherub', 'guardian', 'seraph'], 'seraph');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, wingSpan, angelicTier, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#D6E2EE', gold: '#B8C4D4', ivory: '#EEF4FA', core: '#2A3446', grip: '#4B3A2E', ribbon: '#2F6FD6', glow: '#4CC9F0' },
        epic: { blade: '#DCE4F2', gold: '#C8A8E8', ivory: '#F3EFFA', core: '#26243A', grip: '#3F2D42', ribbon: '#7B4FE0', glow: '#A371F7' },
        legendary: { blade: '#E6EDF5', gold: '#DFB152', ivory: '#F7F3EA', core: '#283244', grip: '#5A3A24', ribbon: '#2F6FD6', glow: '#FFCA4B' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasHaloRing = angelicTier === 'seraph';
    const hasPommelRibbon = angelicTier !== 'cherub';
    const featherCount = angelicTier === 'seraph' ? 4 : (angelicTier === 'guardian' ? 3 : 2);

    const L = strictLayout({
        S,
        gripLen: 0.27 * S,
        rGrip: 0.025 * S,
        wingHalfW: wingSpan * 0.5 * S,
        guardThickX: 0.070 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.148 * S,
        bladeWShoulder: 0.178 * S,
        bladeThickX: 0.052 * S,
        rGem: 0.042 * S,
        rHalo: 0.125 * S,
        rRivet: 0.011 * S,
        rPommelRing: 0.022 * S,
        hasHaloRing,
        hasPommelRibbon,
        featherCount
    });

    const matBlade = makeMat('mat_angel_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGold = makeMat('mat_angel_gold', 'metal_hardware', { color: pal.gold, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matIvory = makeMat('mat_angel_ivory', 'primary_surface', { color: pal.ivory, roughness: 0.44, metalness: 0.06, aoMode: 'warm' });
    const matCore = makeMat('mat_angel_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_angel_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.03, microKind: 'leather' });
    const matRibbon = makeMat('mat_angel_ribbon', 'cloth_accent', { color: pal.ribbon, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_angel_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_angel_blade) matByName.mat_angel_blade.color.set(p.blade);
        if (matByName.mat_angel_gold) matByName.mat_angel_gold.color.set(p.gold);
        if (matByName.mat_angel_ivory) matByName.mat_angel_ivory.color.set(p.ivory);
        if (matByName.mat_angel_core) matByName.mat_angel_core.color.set(p.core);
        if (matByName.mat_angel_grip) matByName.mat_angel_grip.color.set(p.grip);
        if (matByName.mat_angel_ribbon) matByName.mat_angel_ribbon.color.set(p.ribbon);
        if (matByName.mat_angel_gem) {
            matByName.mat_angel_gem.color.set(g);
            setDayEmissive(matByName.mat_angel_gem, g, 0.38);
            setNightEmissive(matByName.mat_angel_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGold, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelWingPts = [
        [0.012 * S, -0.012 * S], [0.052 * S, -0.022 * S], [0.064 * S, 0.004 * S],
        [0.044 * S, 0.026 * S], [0.012 * S, 0.018 * S]
    ];
    for (const sz of [-1, 1]) {
        const pts = sz > 0 ? pommelWingPts : pommelWingPts.map(([u, v]) => [-u, v]).reverse();
        const pwGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, 0.028 * S, 0.005 * S, {
            axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
        }), 0.14);
        const pwMesh = makeMesh(`pommel_wing_${sz > 0 ? 'f' : 'b'}`, pwGeo, matGold);
        pwMesh.position.set(0, gripRes.pommelBottomY + 0.036 * S, 0);
        animGroup.add(pwMesh);
        pwGeo.dispose();
    }

    const guardY = gripRes.topY + 0.028 * S;
    const hw = L.wingHalfW;

    const hubGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.072 * S, -0.036 * S], [0, -0.054 * S], [0.072 * S, -0.036 * S],
        [0.088 * S, 0.024 * S], [0.044 * S, 0.062 * S], [0, 0.072 * S],
        [-0.044 * S, 0.062 * S], [-0.088 * S, 0.024 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const guardHub = markNamedPart(makeMesh('guard_sanctuary_hub', hubGeo, matGold));
    guardHub.position.set(0, guardY, 0);
    animGroup.add(guardHub);
    hubGeo.dispose();

    const wingArchBasePts = [
        [0.045 * S, -0.012 * S], [hw * 0.48, -0.008 * S], [hw * 0.86, 0.034 * S],
        [hw, 0.088 * S], [hw * 0.90, 0.112 * S], [hw * 0.56, 0.064 * S],
        [0.052 * S, 0.046 * S]
    ];
    for (const sz of [-1, 1]) {
        const archPts = sz > 0 ? wingArchBasePts : wingArchBasePts.map(([u, v]) => [-u, v]).reverse();
        const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.guardThickX * 0.78, 0.010 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.15);
        const archMesh = markNamedPart(makeMesh(`guard_wing_arch_${sz > 0 ? 'f' : 'b'}`, archGeo, matGold));
        archMesh.position.set(0, guardY + 0.006 * S, 0);
        animGroup.add(archMesh);
        archGeo.dispose();

        for (let i = 0; i < L.featherCount; i++) {
            const t = (i + 0.5) / L.featherCount;
            const zRoot = (0.065 * S) + t * (hw * 0.72);
            const fLen = (0.082 + (1 - t) * 0.042) * S + (hw - 0.15 * S) * 0.28;
            const fW = (0.030 - t * 0.005) * S;
            const fThick = (0.036 - i * 0.004) * S;
            const fPts = [
                [0, -fW * 0.42], [fLen * 0.68, -fW * 0.50], [fLen, -fW * 0.08],
                [fLen * 0.78, fW * 0.46], [0, fW * 0.48]
            ];
            const pts = sz > 0 ? fPts : fPts.map(([u, v]) => [-u, v]).reverse();
            const fGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, fThick, 0.006 * S, {
                axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
            }), 0.12);
            const fMesh = makeMesh(`guard_feather_${sz > 0 ? 'f' : 'b'}_${i}`, fGeo, matIvory);
            fMesh.position.set(0, guardY + (-0.014 + t * 0.056) * S, sz * zRoot);
            fMesh.rotation.x = sz * (0.24 - t * 0.42);
            animGroup.add(fMesh);
            fGeo.dispose();
        }
    }

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.082 * S, 0.082 * S, 0.008 * S, 2, 2.5));
        const bezel = makeMesh(`guard_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matCore);
        bezel.position.set(sx * (L.guardThickX * 0.44), guardY + 0.008 * S, 0);
        animGroup.add(bezel);
        bezelGeo.dispose();

        for (const sz of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.42), guardY + 0.032 * S, sz * (hw * 0.46));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const ricassoY = guardY + 0.078 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, 0.118 * S, L.bladeWBase * 1.14, 0.014 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const claspPts = [
        [L.bladeWBase * 0.42, -0.048 * S], [L.bladeWBase * 0.72, -0.022 * S],
        [L.bladeWBase * 0.64, 0.056 * S], [L.bladeWBase * 0.38, 0.038 * S]
    ];
    for (const sz of [-1, 1]) {
        const pts = sz > 0 ? claspPts : claspPts.map(([u, v]) => [-u, v]).reverse();
        const cGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, L.guardThickX * 0.66, 0.007 * S, {
            axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
        }), 0.14);
        const clasp = makeMesh(`ricasso_wing_clasp_${sz > 0 ? 'f' : 'b'}`, cGeo, matIvory);
        clasp.position.set(0, ricassoY + 0.012 * S, 0);
        animGroup.add(clasp);
        cGeo.dispose();
    }

    const crestMat = makeCanvasDecal('mat_angel_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.ivory;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.86, h * 0.36);
        ctx2d.lineTo(w * 0.68, h * 0.62);
        ctx2d.lineTo(w * 0.5, h * 0.48);
        ctx2d.lineTo(w * 0.32, h * 0.62);
        ctx2d.lineTo(w * 0.14, h * 0.36);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.62, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.38, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.082 * S, 0.082 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.082 * S, 0.082 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const bladeBaseY = guardY + 0.092 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.bladeWShoulder * 0.62, -0.022 * S], [0, -0.042 * S], [L.bladeWShoulder * 0.62, -0.022 * S],
        [L.bladeWShoulder * 0.52, 0.032 * S], [0, 0.056 * S], [-L.bladeWShoulder * 0.52, 0.032 * S]
    ], L.bladeThickX * 1.18, 0.007 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.14);
    const bladeCollar = markNamedPart(makeMesh('blade_celestial_collar', collarGeo, matGold));
    bladeCollar.position.set(0, bladeBaseY + L.bladeLen * 0.16, 0);
    animGroup.add(bladeCollar);
    collarGeo.dispose();

    if (L.hasHaloRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, bladeBaseY + L.bladeLen * 0.08, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
        }));
        const haloGeo = new THREE.TorusGeometry(L.rHalo, 0.009 * S, 8, 28);
        haloGeo.rotateX(Math.PI * 0.5);
        const haloMesh = makeMesh('celestial_halo_ring', haloGeo, matGold, false);
        haloMesh.userData.allowFloat = true;
        ringPivot.add(haloMesh);
        haloGeo.dispose();

        const starGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const star = makeMesh(`halo_star_${i}`, starGeo, matGem, false);
            star.position.set(Math.cos(ang) * L.rHalo, 0, Math.sin(ang) * L.rHalo);
            star.userData.allowFloat = true;
            ringPivot.add(star);
        }
        starGeo.dispose();
    }

    if (L.hasPommelRibbon) {
        const ringGeo = new THREE.TorusGeometry(L.rPommelRing, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGold);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const ribbon = makeSkinnedTube('weapon_angelic_ribbon', [
            [0, 0, 0], [0.008 * S, -0.072 * S, -0.012 * S], [0.014 * S, -0.148 * S, -0.018 * S]
        ], [0.018 * S, 0.026 * S, 0.010 * S], matRibbon, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of ribbon.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}