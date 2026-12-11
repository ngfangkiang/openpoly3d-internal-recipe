// Asset: demon_wings | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (bat_dragon back-mount wings) | Rig: aquatic_flyer
// Zeroed 3-Stage Z-Fold bone chain + skinned scalloped membrane + articulated thumb claws

export const meta = {
    id: 'demon_wings',
    name: 'Abyssal Demon Wings',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.90, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'foldable_wings'],
    sceneTags: ['wings', 'demon', 'wearable', 'dark_fantasy', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hellfire_obsidian', options: ['hellfire_obsidian', 'void_amethyst', 'bone_gargoyle'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        spanRatio: { type: 'number', group: 'proportion', default: 1.05, min: 0.8, max: 1.35, step: 0.05 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        hasBackSpines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hellfire Glide', values: { colorway: 'hellfire_obsidian', pauldronsTier: 2, spanRatio: 1.05, foldAmount: 0.0, hasBackSpines: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Folded Gargoyle', values: { colorway: 'bone_gargoyle', pauldronsTier: 1, spanRatio: 0.85, foldAmount: 0.8, hasBackSpines: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Overlord Span', values: { colorway: 'hellfire_obsidian', pauldronsTier: 3, spanRatio: 1.30, foldAmount: 0.0, hasBackSpines: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Void Awakening', values: { colorway: 'void_amethyst', pauldronsTier: 2, spanRatio: 1.15, foldAmount: 0.2, hasBackSpines: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Stalker', values: { colorway: 'void_amethyst', pauldronsTier: 1, spanRatio: 1.20, foldAmount: 0.4, hasBackSpines: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['abyssal_horn_crown', 'demon_lord_greatsword', 'infernal_cape', 'obsidian_pauldron_armor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeRoundedBox, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeBackMountWingChain, makeSkinnedWingMembrane,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hellfire_obsidian', 'void_amethyst', 'bone_gargoyle'], 'hellfire_obsidian');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const spanRatio = clamp(options.spanRatio, 0.8, 1.35, 1.05);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasBackSpines = options.hasBackSpines !== undefined ? Boolean(options.hasBackSpines) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, spanRatio, foldAmount, hasBackSpines, nightMode, scale: S });

    const PALETTES = {
        hellfire_obsidian: { chitin: '#2B2830', membrane: '#6E2330', horn: '#C9B59A', metal: '#4A4E59', core: '#FF4B2B' },
        void_amethyst: { chitin: '#272336', membrane: '#4A2B6B', horn: '#B8B0CC', metal: '#525964', core: '#FF3B6B' },
        bone_gargoyle: { chitin: '#525660', membrane: '#4A3A3A', horn: '#DDD0B8', metal: '#7A6848', core: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.hellfire_obsidian;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('wings', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });
    const L = strictLayout({
        S,
        hubZ: Math.max(0.056 * S, clr.hubClearZ * S),
        hubY: clr.pauldronClearY * S,
        scapulaHalfW: clr.scapulaHalfW * S,
        humerusLen: 0.35 * S * spanRatio,
        radiusLen: 0.42 * S * spanRatio,
        manusLen: 0.44 * S * spanRatio,
        rHumerus: 0.032 * S,
        rRadius: 0.024 * S,
        rManus: 0.017 * S
    });

    const matChitin = makeMat('mat_wing_chitin', 'primary_surface', {
        color: pal.chitin, roughness: 0.44, metalness: 0.12, microKind: 'scales', weathering: 'subtle', aoMode: 'warm'
    });
    const matMembrane = makeMat('mat_wing_membrane', 'organic_skin', {
        color: pal.membrane, roughness: 0.74, metalness: 0.03, microKind: 'hide_wrinkle', side: THREE.DoubleSide, aoMode: 'warm'
    });
    const matHorn = makeMat('mat_wing_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.56, metalness: 0.04, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matMetal = makeMat('mat_wing_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matCore = makeMat('mat_wing_core', 'emissive_core', {
        color: pal.core, roughness: 0.10, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSigil = makeCanvasDecal('mat_wing_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#1E1A24';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.core;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.28);
        ctx.lineTo(cx + w * 0.22, cy + h * 0.18);
        ctx.lineTo(cx - w * 0.22, cy + h * 0.18);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = pal.core;
        ctx.beginPath();
        ctx.arc(cx, cy + h * 0.04, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.38, metalness: 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.15,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hellfire_obsidian;
        if (matByName.mat_wing_chitin) matByName.mat_wing_chitin.color.set(p.chitin);
        if (matByName.mat_wing_membrane) matByName.mat_wing_membrane.color.set(p.membrane);
        if (matByName.mat_wing_horn) matByName.mat_wing_horn.color.set(p.horn);
        if (matByName.mat_wing_metal) matByName.mat_wing_metal.color.set(p.metal);
        if (matByName.mat_wing_core) {
            matByName.mat_wing_core.color.set(p.core);
            setDayEmissive(matByName.mat_wing_core, p.core, 0.30);
            setNightEmissive(matByName.mat_wing_core, p.core, 1.45);
        }
        if (matByName.mat_wing_sigil) {
            setDayEmissive(matByName.mat_wing_sigil, p.core, 0.15);
            setNightEmissive(matByName.mat_wing_sigil, p.core, 0.95);
        }
    });

    const hubBone = markNamedPart(makeBonePivot('harness_hub_pivot', animGroup, [0, L.hubY, L.hubZ], {
        role: 'wing_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-10, 10] }
    }));

    const hubPlate = markNamedPart(makeMesh('harness_hub_plate', makeRoundedBox(0.23 * S, 0.26 * S, 0.064 * S, 0.020 * S, { segments: 2, smoothness: 2.5, taper: 1.12 }), matChitin));
    const hubMountPad = makeMesh('harness_mount_pad', makeRoundedBox(0.17 * S, 0.19 * S, 0.036 * S, 0.012 * S, 2, 2.4), matMetal);
    hubMountPad.position.set(0, 0, -0.042 * S);

    const hubCrestTop = makeMesh('harness_crest_top', makeRoundedBox(0.13 * S, 0.08 * S, 0.048 * S, 0.014 * S, 2, 2.5), matChitin);
    hubCrestTop.position.set(0, 0.145 * S, 0.014 * S);
    const hubCrestBot = makeMesh('harness_crest_bot', makeRoundedBox(0.10 * S, 0.07 * S, 0.042 * S, 0.012 * S, { segments: 2, smoothness: 2.5, taper: 0.72 }), matChitin);
    hubCrestBot.position.set(0, -0.145 * S, 0.010 * S);
    const hubTailSpur = makeMesh('harness_tail_spur', makeTaperedTube([[0, -0.15 * S, 0.012 * S], [0, -0.22 * S, 0.026 * S], [0, -0.27 * S, 0.010 * S]], [0.022 * S, 0.014 * S, 0.004 * S], 8, 6), matHorn);
    hubBone.add(hubPlate, hubMountPad, hubCrestTop, hubCrestBot, hubTailSpur);

    mountSurfaceDecal('harness_sigil_decal', hubCrestTop, matSigil, [0.058 * S, 0.058 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: hubBone
    });

    for (const sgnStrap of [-1, 1]) {
        const tag = sgnStrap < 0 ? 'l' : 'r';
        const strap = makeMesh(`harness_strap_${tag}`, makeRoundedBox(0.034 * S, 0.22 * S, 0.022 * S, 0.007 * S, 2, 2.4), matMetal);
        strap.position.set(sgnStrap * 0.088 * S, 0, -0.026 * S);
        const rivetTop = makeMesh(`harness_rivet_top_${tag}`, new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.014 * S, 8), matMetal);
        rivetTop.rotation.x = Math.PI * 0.5;
        rivetTop.position.set(sgnStrap * 0.082 * S, 0.088 * S, 0.032 * S);
        const rivetBot = makeMesh(`harness_rivet_bot_${tag}`, new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 8), matMetal);
        rivetBot.rotation.x = Math.PI * 0.5;
        rivetBot.position.set(sgnStrap * 0.068 * S, -0.088 * S, 0.030 * S);
        hubBone.add(strap, rivetTop, rivetBot);
    }

    const coreBezel = makeMesh('harness_core_bezel', makeRoundedBox(0.095 * S, 0.115 * S, 0.030 * S, 0.016 * S, 2, 2.4), matMetal);
    coreBezel.position.set(0, -0.005 * S, 0.034 * S);
    hubBone.add(coreBezel);

    const corePivot = markNamedPart(makeBonePivot('core_pivot', hubBone, [0, -0.005 * S, 0.052 * S], {
        role: 'energy_core', kind: 'skinned_bone', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGem = makeMesh('harness_core_gem', makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)), matCore, false);
    coreGem.scale.set(0.85, 1.25, 0.65);
    corePivot.add(coreGem);

    if (hasBackSpines) {
        const spineYs = [0.095 * S, -0.095 * S];
        for (const [idx, sy] of spineYs.entries()) {
            const spine = makeMesh(`harness_dorsal_spine_${idx + 1}`, makeTaperedTube([
                [0, sy, 0.024 * S],
                [0, sy + (idx === 0 ? 0.045 * S : -0.025 * S), 0.072 * S],
                [0, sy + (idx === 0 ? 0.085 * S : -0.048 * S), 0.105 * S]
            ], [0.018 * S, 0.011 * S, 0.003 * S], 8, 6), matHorn);
            hubBone.add(spine);
        }
    }

    for (const side of ['l', 'r']) {
        const chain = makeBackMountWingChain(side, hubBone, {
            space: 'back_mount', wingType: 'bat_dragon', scale: S,
            scapulaHalfW: L.scapulaHalfW,
            humerusLength: L.humerusLen, radiusLength: L.radiusLen, manusLength: L.manusLen,
            foldAmount
        });
        const sgn = chain.sgn;

        const shCap = markNamedPart(makeMesh(`wing_shoulder_cap_${side}`, makeRoundedBox(0.095 * S, 0.086 * S, 0.074 * S, 0.020 * S, 2, 2.5), matChitin));
        shCap.position.set(sgn * 0.028 * S, 0.018 * S, 0);
        const shCollar = makeMesh(`wing_shoulder_collar_${side}`, makeRoundedBox(0.048 * S, 0.092 * S, 0.080 * S, 0.012 * S, 2, 2.4), matMetal);
        shCollar.position.set(-sgn * 0.016 * S, 0.008 * S, 0);
        const midH = [chain.humerusEndLocal[0] * 0.5, chain.humerusEndLocal[1] * 0.5 + 0.024 * S, chain.humerusEndLocal[2] * 0.5 + 0.014 * S];
        const humerusMesh = markNamedPart(makeMesh(`wing_humerus_${side}`, makeTaperedTube([[0, 0, 0], midH, chain.humerusEndLocal], [L.rHumerus * 1.15, L.rHumerus * 0.92, L.rRadius * 1.08], 10, 8), matChitin));
        chain.shoulderHost.add(shCap, shCollar, humerusMesh);

        if (hasBackSpines) {
            const shHorn = makeMesh(`wing_shoulder_horn_${side}`, makeTaperedTube([
                [sgn * 0.04 * S, 0.04 * S, 0.01 * S],
                [sgn * 0.09 * S, 0.11 * S, 0.035 * S],
                [sgn * 0.12 * S, 0.17 * S, 0.018 * S]
            ], [0.020 * S, 0.012 * S, 0.004 * S], 8, 6), matHorn);
            chain.shoulderHost.add(shHorn);
        }

        const elKnuckle = makeMesh(`wing_elbow_knuckle_${side}`, makeRoundedBox(0.068 * S, 0.068 * S, 0.062 * S, 0.018 * S, 2, 2.5), matChitin);
        const elBand = makeMesh(`wing_elbow_band_${side}`, makeRoundedBox(0.052 * S, 0.074 * S, 0.066 * S, 0.012 * S, 2, 2.4), matMetal);
        const midR = [chain.radiusEndLocal[0] * 0.5, chain.radiusEndLocal[1] * 0.5 + 0.022 * S, chain.radiusEndLocal[2] * 0.5 + 0.010 * S];
        const radiusMesh = markNamedPart(makeMesh(`wing_radius_${side}`, makeTaperedTube([[0, 0, 0], midR, chain.radiusEndLocal], [L.rRadius * 1.06, L.rRadius * 0.86, L.rManus * 1.12], 10, 8), matChitin));
        chain.elbowHost.add(elKnuckle, elBand, radiusMesh);

        if (hasBackSpines) {
            const elSpur = makeMesh(`wing_elbow_spur_${side}`, makeTaperedTube([
                [0, -0.02 * S, 0.01 * S],
                [-sgn * 0.03 * S, -0.075 * S, 0.032 * S],
                [-sgn * 0.05 * S, -0.125 * S, 0.020 * S]
            ], [0.016 * S, 0.010 * S, 0.003 * S], 8, 6), matHorn);
            chain.elbowHost.add(elSpur);
        }

        const wrKnuckle = makeMesh(`wing_wrist_knuckle_${side}`, makeRoundedBox(0.058 * S, 0.058 * S, 0.054 * S, 0.016 * S, 2, 2.5), matChitin);
        const wrCuff = makeMesh(`wing_wrist_cuff_${side}`, makeRoundedBox(0.062 * S, 0.044 * S, 0.058 * S, 0.010 * S, 2, 2.4), matMetal);
        const manusMesh = markNamedPart(makeMesh(`wing_manus_${side}`, makeTaperedTube([[0, 0, 0], chain.manusEndLocal], [L.rManus, 0.007 * S], 10, 8), matChitin));
        const tipClaw = makeMesh(`wing_tip_claw_${side}`, makeTaperedTube([
            chain.manusEndLocal,
            [chain.manusEndLocal[0] + sgn * 0.055 * S, chain.manusEndLocal[1] + 0.025 * S, chain.manusEndLocal[2] + 0.012 * S],
            [chain.manusEndLocal[0] + sgn * 0.095 * S, chain.manusEndLocal[1] - 0.012 * S, chain.manusEndLocal[2] + 0.005 * S]
        ], [0.010 * S, 0.007 * S, 0.002 * S], 8, 6), matHorn);
        chain.wristHost.add(wrKnuckle, wrCuff, manusMesh, tipClaw);

        const clawPivot = markNamedPart(makeBonePivot(`wing_claw_${side}_pivot`, chain.wristHost, [0, 0.022 * S, 0.010 * S], {
            role: 'wing_claw', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-30, 45], y: [-20, 20] }
        }));
        const clawCollar = makeMesh(`wing_claw_collar_${side}`, makeRoundedBox(0.034 * S, 0.024 * S, 0.032 * S, 0.008 * S, 2, 2.4), matMetal);
        const clawHorn = makeMesh(`wing_claw_horn_${side}`, makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.032 * S, 0.072 * S, 0.038 * S],
            [sgn * 0.055 * S, 0.128 * S, 0.016 * S]
        ], [0.017 * S, 0.011 * S, 0.003 * S], 8, 6), matHorn);
        clawPivot.add(clawCollar, clawHorn);

        let fIdx = 0;
        for (const spar of chain.fingerSparsInWrist) {
            if (spar.isLeadingEdge) continue;
            fIdx++;
            const rib = makeMesh(`wing_finger_rib_${fIdx}_${side}`, makeTaperedTube([spar.start, spar.end], [0.013 * S, 0.005 * S], 8, 6), matChitin);
            chain.wristHost.add(rib);
            if (hasBackSpines) {
                const dx = spar.end[0] - spar.start[0];
                const dy = spar.end[1] - spar.start[1];
                const dz = spar.end[2] - spar.start[2];
                const len = Math.max(0.01, Math.hypot(dx, dy, dz));
                const tipEnd = [spar.end[0] + (dx / len) * 0.048 * S, spar.end[1] + (dy / len) * 0.048 * S, spar.end[2] + (dz / len) * 0.048 * S];
                const fTip = makeMesh(`wing_finger_tip_${fIdx}_${side}`, makeTaperedTube([spar.end, tipEnd], [0.006 * S, 0.002 * S], 6, 5), matHorn);
                chain.wristHost.add(fTip);
            }
        }

        const memRes = makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            scallopDepth: 0.22, camber: 0.038, billow: 0.026, curvesInRootBoneSpace: true, receiveShadow: false
        });
        if (memRes && memRes.mesh) memRes.mesh.receiveShadow = false;

        addCollider({
            name: `col_wing_${side}`, type: 'box', parentNode: chain.elbowPivot,
            center: [chain.radiusEndLocal[0] * 0.5, chain.radiusEndLocal[1] * 0.5 - 0.14 * S, chain.radiusEndLocal[2] * 0.5],
            rot: [0, 0, -sgn * 0.22],
            halfExtents: [L.radiusLen * 0.65, 0.30 * S, 0.08 * S],
            layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'wings' });
    addCollider({
        name: 'col_wing_hub', type: 'box', parentNode: hubBone,
        center: [0, 0, 0], halfExtents: [0.14 * S, 0.16 * S, 0.065 * S], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(((L.scapulaHalfW + L.humerusLen + L.radiusLen + L.manusLen) * 2).toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number((0.48 * S).toFixed(4))
        }
    });
}