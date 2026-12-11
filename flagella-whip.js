// Asset: flagella_whip | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Bio-organic abyssal flagella whip with sculpted mandible calyx guard, articulated 6-bone skinned lash, chitin barbs & bioluminescent core.

export const meta = {
    id: 'flagella_whip',
    name: 'Abyssal Flagella Whip',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core', 'whip_lash'],
    sceneTags: ['weapon', 'whip', 'flagella', 'abyssal', 'biomech', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        whipLength: { type: 'number', group: 'proportion', default: 1.05, min: 0.78, max: 1.32, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.30, min: 0.22, max: 0.38, step: 0.04 },
        lashStyle: { type: 'select', group: 'structure', default: 'barbed_cilia', options: ['barbed_cilia', 'barbed_only', 'smooth_lash'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Sovereign Whip', values: { rarity: 'legendary', accentColor: '', whipLength: 1.05, guardWidth: 0.30, lashStyle: 'barbed_cilia', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tide Striker Lash', values: { rarity: 'rare', accentColor: '', whipLength: 0.78, guardWidth: 0.22, lashStyle: 'smooth_lash', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Leviathan Scourge', values: { rarity: 'legendary', accentColor: '', whipLength: 1.32, guardWidth: 0.38, lashStyle: 'barbed_cilia', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Lash', values: { rarity: 'epic', accentColor: '#00E5FF', whipLength: 1.11, guardWidth: 0.30, lashStyle: 'barbed_cilia', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Venom Spine Whip', values: { rarity: 'epic', accentColor: '#FF3B6B', whipLength: 0.96, guardWidth: 0.34, lashStyle: 'barbed_only', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['abyssal_tentacle_shield', 'venom_barb_dagger', 'bioluminescent_angler_staff', 'chitin_corsair_blade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const whipLength = clamp(options.whipLength, 0.78, 1.32, 1.05);
    const guardWidth = clamp(options.guardWidth, 0.22, 0.38, 0.30);
    const lashStyle = pick(options.lashStyle, ['barbed_cilia', 'barbed_only', 'smooth_lash'], 'barbed_cilia');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, whipLength, guardWidth, lashStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { chitin: '#2F5D7C', metal: '#8E9EAD', core: '#26303D', tendon: '#4B8AA8', grip: '#4A3628', horn: '#C9D6DE', glow: '#38D9FF' },
        epic: { chitin: '#4B2E6E', metal: '#A882C8', core: '#241D30', tendon: '#7B4FA6', grip: '#3A2638', horn: '#E0C8E8', glow: '#FF3B6B' },
        legendary: { chitin: '#1E4D4B', metal: '#D4A24C', core: '#242B33', tendon: '#2F7A70', grip: '#5A3A22', horn: '#E8D9B5', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasBarbs = lashStyle === 'barbed_cilia' || lashStyle === 'barbed_only';
    const hasCilia = lashStyle === 'barbed_cilia';

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.025 * S,
        guardW: guardWidth * S,
        guardH: 0.092 * S,
        guardThickX: 0.068 * S,
        whipLen: whipLength * S,
        rWhipBase: 0.042 * S,
        rWhipMid: 0.026 * S,
        rWhipTip: 0.013 * S,
        hasBarbs,
        hasCilia
    });

    const matChitin = makeMat('mat_wpn_chitin', 'primary_surface', { color: pal.chitin, roughness: 0.38, metalness: 0.14, microKind: 'scales' });
    const matMetal = makeMat('mat_wpn_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80 });
    const matTendon = makeMat('mat_wpn_tendon', 'organic_skin', { color: pal.tendon, roughness: 0.52, metalness: 0.04, microKind: 'hide_wrinkle' });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matHorn = makeMat('mat_wpn_horn', 'stone_mineral', { color: pal.horn, roughness: 0.64, metalness: 0.04, microKind: 'horn_bone' });
    const matGlow = makeMat('mat_wpn_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_chitin) matByName.mat_wpn_chitin.color.set(p.chitin);
        if (matByName.mat_wpn_metal) matByName.mat_wpn_metal.color.set(p.metal);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_tendon) matByName.mat_wpn_tendon.color.set(p.tendon);
        if (matByName.mat_wpn_horn) matByName.mat_wpn_horn.color.set(p.horn);
        if (matByName.mat_wpn_glow) {
            matByName.mat_wpn_glow.color.set(g);
            setDayEmissive(matByName.mat_wpn_glow, g, 0.35);
            setNightEmissive(matByName.mat_wpn_glow, g, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matMetal, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const guardY = gripRes.topY + 0.024 * S;
    const hw = L.guardW * 0.5;

    const calyxGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.042 * S], [-hw * 0.72, -0.022 * S], [0, -0.042 * S],
        [hw * 0.72, -0.022 * S], [hw, 0.042 * S], [hw * 0.82, 0.072 * S],
        [hw * 0.34, 0.048 * S], [0, 0.068 * S], [-hw * 0.34, 0.048 * S], [-hw * 0.82, 0.072 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const calyxMesh = markNamedPart(makeMesh('weapon_calyx_guard', calyxGeo, matChitin));
    calyxMesh.position.set(0, guardY, 0);
    animGroup.add(calyxMesh);
    calyxGeo.dispose();

    const calyxCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.105 * S, 0.115 * S, 0.014 * S, 2, 2.5));
    const calyxCore = markNamedPart(makeMesh('weapon_calyx_core', calyxCoreGeo, matCore));
    calyxCore.position.set(0, guardY + 0.056 * S, 0);
    animGroup.add(calyxCore);
    calyxCoreGeo.dispose();

    const mandibleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.062 * S, 0.022 * S], [0.078 * S, 0.078 * S],
        [0.036 * S, 0.095 * S], [0.018 * S, 0.048 * S], [-0.012 * S, 0.020 * S]
    ], L.guardThickX * 0.62, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.74, 0.044 * S, 0.044 * S, 0.010 * S, 2, 2.5));

    for (const sz of [-1, 1]) {
        const tagZ = sz > 0 ? 'f' : 'b';
        const mand = markNamedPart(makeMesh(`guard_mandible_${tagZ}`, mandibleGeo, matMetal));
        mand.position.set(0, guardY + 0.032 * S, sz * (hw * 0.44));
        if (sz < 0) mand.rotation.y = Math.PI;
        animGroup.add(mand);

        const cap = makeMesh(`guard_tip_cap_${tagZ}`, tipCapGeo, matMetal);
        cap.position.set(0, guardY + 0.044 * S, sz * (hw - 0.010 * S));
        animGroup.add(cap);

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${tagZ}`, rivetGeo, matMetal);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.014 * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    mandibleGeo.dispose();
    rivetGeo.dispose();
    tipCapGeo.dispose();

    const bowGeo = makeTaperedTube([
        [0, guardY - 0.018 * S, hw * 0.72],
        [0, guardY - 0.075 * S, hw * 0.78],
        [0, gripRes.pommelBottomY + 0.072 * S, hw * 0.56],
        [0, gripRes.pommelBottomY + 0.032 * S, 0.022 * S]
    ], [0.013 * S, 0.015 * S, 0.012 * S, 0.011 * S], 14, 8, { profile: 'round' });
    const knuckleBow = markNamedPart(makeMesh('weapon_knuckle_bow', bowGeo, matMetal));
    animGroup.add(knuckleBow);
    bowGeo.dispose();

    const sigilMat = makeCanvasDecal('mat_wpn_sigil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0.4, Math.PI * 1.75);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.30, clipCircle: true });

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.076 * S, 0.076 * S, 0.010 * S, 2, 2.5));
    const bezelGeo = new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const tagX = sx > 0 ? 'l' : 'r';
        const cheek = makeMesh(`guard_cheek_${tagX}`, cheekGeo, matChitin);
        cheek.position.set(sx * (L.guardThickX * 0.44), guardY + 0.056 * S, 0);
        animGroup.add(cheek);

        mountSurfaceDecal(`weapon_calyx_crest_${tagX}`, cheek, sigilMat, [0.052 * S, 0.052 * S], {
            face: sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const bezel = makeMesh(`core_bezel_${tagX}`, bezelGeo, matMetal);
        bezel.position.set(sx * (L.guardThickX * 0.48), guardY + 0.008 * S, 0);
        bezel.rotation.y = Math.PI * 0.5;
        animGroup.add(bezel);
    }
    cheekGeo.dispose();
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGlow, false));
    gemGeo.dispose();

    const whipBaseY = guardY + 0.092 * S;
    const whipPivot = markNamedPart(makeBonePivot('whip_pivot', animGroup, [0, whipBaseY, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-40, 40], y: [-35, 35], z: [-40, 40] }
    }));

    const wL = L.whipLen;
    const whipPts = [
        [0, -0.022 * S, 0],
        [0.010 * S, wL * 0.16, 0.075 * S],
        [0.022 * S, wL * 0.34, 0.145 * S],
        [0.006 * S, wL * 0.54, 0.055 * S],
        [-0.018 * S, wL * 0.74, -0.095 * S],
        [-0.008 * S, wL * 0.90, -0.025 * S],
        [0.008 * S, wL * 1.00, 0.115 * S]
    ];
    const whipRadii = [
        L.rWhipBase,
        L.rWhipBase * 0.86,
        L.rWhipMid * 1.15,
        L.rWhipMid * 0.92,
        L.rWhipMid * 0.72,
        L.rWhipTip * 1.25,
        L.rWhipTip
    ];

    const whipRig = makeSkinnedTube('weapon_flagella_lash', whipPts, whipRadii, matTendon, {
        boneCount: 6, bonePrefix: 'whip', parent: whipPivot,
        tubularSeg: 30, radialSeg: 10, profile: 'round'
    });
    for (const b of whipRig.bones) {
        registerJoint(b, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-35, 35], y: [-30, 30], z: [-35, 35] }
        });
    }

    const barbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.016 * S], [0.044 * S, -0.008 * S], [0.058 * S, 0.018 * S],
        [0.018 * S, 0.026 * S], [-0.006 * S, 0.010 * S]
    ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));

    for (let i = 1; i < whipRig.bones.length; i++) {
        const bone = whipRig.bones[i];
        const frac = i / whipRig.bones.length;
        const rSeg = L.rWhipBase * (1 - frac * 0.62);
        const ringGeo = new THREE.TorusGeometry(rSeg * 0.96, 0.0075 * S * (1 - frac * 0.3), 7, 14);
        const ring = makeMesh(`whip_ring_${i}`, ringGeo, i % 2 === 0 ? matMetal : matChitin);
        ring.rotation.x = Math.PI * 0.5;
        bone.add(ring);
        ringGeo.dispose();

        if (L.hasBarbs) {
            const barbScale = 1.05 - frac * 0.42;
            const barbF = makeMesh(`whip_barb_f_${i}`, barbGeo, matHorn);
            barbF.position.set(0, 0, rSeg * 0.58);
            barbF.scale.setScalar(barbScale);
            bone.add(barbF);

            const barbB = makeMesh(`whip_barb_b_${i}`, barbGeo, matChitin);
            barbB.position.set(0, 0, -rSeg * 0.58);
            barbB.rotation.y = Math.PI;
            barbB.scale.setScalar(barbScale * 0.85);
            bone.add(barbB);

            if (roleProfile.enableEnergyCore && i <= 4) {
                const bioNode = makeMesh(`whip_bio_node_${i}`, nodeGeo, matGlow, false);
                bioNode.position.set((i % 2 === 0 ? 1 : -1) * rSeg * 0.92, 0.012 * S, 0);
                bone.add(bioNode);
            }
        }
    }
    barbGeo.dispose();
    nodeGeo.dispose();

    const stingerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.016 * S, -0.012 * S], [0.022 * S, -0.016 * S], [0.068 * S, 0.036 * S],
        [0.092 * S, 0.095 * S], [0.024 * S, 0.064 * S], [-0.018 * S, 0.024 * S]
    ], 0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.16);
    const stingerMesh = markNamedPart(makeMesh('weapon_stinger_tip', stingerGeo, matHorn));
    stingerMesh.position.set(whipRig.tipLocalPos[0], whipRig.tipLocalPos[1] - 0.008 * S, whipRig.tipLocalPos[2]);
    whipRig.tipBone.add(stingerMesh);
    stingerGeo.dispose();

    const glandGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    const glandMesh = makeMesh('weapon_stinger_gland', glandGeo, matGlow, false);
    glandMesh.position.set(whipRig.tipLocalPos[0], whipRig.tipLocalPos[1] + 0.018 * S, whipRig.tipLocalPos[2] + 0.022 * S);
    whipRig.tipBone.add(glandMesh);
    glandGeo.dispose();

    if (L.hasCilia) {
        const beadGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
        const spurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.038 * S, 0.014 * S], [0.022 * S, 0.056 * S], [-0.006 * S, 0.022 * S]
        ], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);

        for (const sx of [-1, 1]) {
            const tagX = sx > 0 ? 'l' : 'r';
            const ciliaPts = [
                [sx * 0.028 * S, whipBaseY - 0.012 * S, 0],
                [sx * 0.105 * S, whipBaseY + 0.085 * S, -0.028 * S],
                [sx * 0.142 * S, whipBaseY + 0.195 * S, 0.018 * S],
                [sx * 0.102 * S, whipBaseY + 0.285 * S, 0.052 * S]
            ];
            const ciliaGeo = makeTaperedTube(ciliaPts, [0.015 * S, 0.013 * S, 0.009 * S, 0.006 * S], 14, 8, { profile: 'round' });
            const ciliaMesh = markNamedPart(makeMesh(`guard_cilia_${tagX}`, ciliaGeo, matTendon));
            animGroup.add(ciliaMesh);
            ciliaGeo.dispose();

            const tipPt = ciliaPts[ciliaPts.length - 1];
            const bead = makeMesh(`guard_cilia_bead_${tagX}`, beadGeo, matGlow, false);
            bead.position.set(tipPt[0], tipPt[1], tipPt[2]);
            animGroup.add(bead);

            const spur = makeMesh(`guard_basal_spur_${tagX}`, spurGeo, matHorn);
            spur.position.set(sx * (L.guardThickX * 0.42), guardY + 0.072 * S, 0.036 * S);
            spur.rotation.z = sx * -0.28;
            animGroup.add(spur);
        }
        beadGeo.dispose();
        spurGeo.dispose();
    }

    const pRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('weapon_pommel_ring', pRingGeo, matMetal);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
    animGroup.add(pommelRing);
    pRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tasselRig = makeSkinnedTube('weapon_pommel_tendril', [
        [0, 0, 0], [0.010 * S, -0.068 * S, -0.014 * S], [-0.008 * S, -0.142 * S, -0.018 * S]
    ], [0.015 * S, 0.020 * S, 0.007 * S], matTendon, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tasselRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', whipRig.tipBone, [
        whipRig.tipLocalPos[0],
        whipRig.tipLocalPos[1] + 0.088 * S,
        whipRig.tipLocalPos[2] + 0.072 * S
    ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_whip_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}