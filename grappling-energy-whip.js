// Asset: grappling_energy_whip | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip, +/-Z guard/sweep)

export const meta = {
    id: 'grappling_energy_whip',
    name: 'Grappling Energy Whip',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'grappling_hook', 'energy_core'],
    sceneTags: ['weapon', 'whip', 'grappling', 'energy', 'scifi', 'cyber', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        whipLength: { type: 'number', group: 'proportion', default: 0.92, min: 0.68, max: 1.16, step: 0.08 },
        emitterWidth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        clawStyle: { type: 'select', group: 'structure', default: 'tri_claw', options: ['dual_fang', 'tri_claw', 'quad_anchor'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Plasma Grapple Lash', values: { rarity: 'legendary', accentColor: '', whipLength: 0.92, emitterWidth: 0.24, clawStyle: 'tri_claw', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Viper Fang', values: { rarity: 'rare', accentColor: '', whipLength: 0.68, emitterWidth: 0.18, clawStyle: 'dual_fang', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Anchor Whip', values: { rarity: 'legendary', accentColor: '', whipLength: 1.16, emitterWidth: 0.32, clawStyle: 'quad_anchor', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Neon Surge Lash', values: { rarity: 'epic', accentColor: '#00E5FF', whipLength: 0.96, emitterWidth: 0.24, clawStyle: 'tri_claw', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Breacher', values: { rarity: 'epic', accentColor: '#FF3B6B', whipLength: 0.84, emitterWidth: 0.30, clawStyle: 'quad_anchor', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cyber_tactical_trooper', 'plasma_breach_shield', 'kinetic_grapple_pack', 'energy_cell_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const whipLength = clamp(options.whipLength, 0.68, 1.16, 0.92);
    const emitterWidth = clamp(options.emitterWidth, 0.18, 0.32, 0.24);
    const clawStyle = pick(options.clawStyle, ['dual_fang', 'tri_claw', 'quad_anchor'], 'tri_claw');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, whipLength, emitterWidth, clawStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { primary: '#B8C4D0', trim: '#6B7A8C', core: '#2A303B', cable: '#363E4A', grip: '#2B2F36', tether: '#2F6FD6', glow: '#00E5FF' },
        epic: { primary: '#A8B6CC', trim: '#6E5698', core: '#222630', cable: '#323646', grip: '#2C2634', tether: '#A371F7', glow: '#FF3B6B' },
        legendary: { primary: '#D4DCE6', trim: '#D4A24C', core: '#262C36', cable: '#343A46', grip: '#3A322C', tether: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);
    const clawCount = clawStyle === 'dual_fang' ? 2 : clawStyle === 'quad_anchor' ? 4 : 3;

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.025 * S,
        emitterW: emitterWidth * S,
        emitterH: 0.155 * S,
        emitterThickX: 0.078 * S,
        rDrum: 0.044 * S,
        rCore: 0.032 * S,
        whipLen: whipLength * S,
        rCableBase: 0.020 * S,
        rCableTip: 0.011 * S,
        rCoil: 0.026 * S,
        rHeadHub: 0.034 * S,
        clawLen: 0.135 * S,
        clawCount
    });

    const matPrimary = makeMat('mat_whip_primary', 'primary_surface', { color: pal.primary, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matTrim = makeMat('mat_whip_trim', 'metal_hardware', { color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_whip_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matCable = makeMat('mat_whip_cable', 'secondary_trim', { color: pal.cable, roughness: 0.58, metalness: 0.24, microKind: 'carbon_weave' });
    const matGrip = makeMat('mat_whip_grip', 'secondary_trim', { color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip' });
    const matTether = makeMat('mat_whip_tether', 'cloth_accent', { color: pal.tether, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_whip_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_whip_primary) matByName.mat_whip_primary.color.set(p.primary);
        if (matByName.mat_whip_trim) matByName.mat_whip_trim.color.set(p.trim);
        if (matByName.mat_whip_tether) matByName.mat_whip_tether.color.set(p.tether);
        if (matByName.mat_whip_glow) {
            matByName.mat_whip_glow.color.set(g);
            setDayEmissive(matByName.mat_whip_glow, g, 0.35);
            setNightEmissive(matByName.mat_whip_glow, g, 1.45);
        }
    });

    // 1. Ergonomic tactical grip centered strictly at [0, 0, 0] + swept knuckle bow
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const guardY = gripRes.topY + 0.036 * S;
    const hw = L.emitterW * 0.5;

    const bowPts = [
        [0, gripRes.pommelBottomY + 0.028 * S, 0.014 * S],
        [0, gripRes.pommelBottomY + 0.010 * S, 0.088 * S],
        [0, 0.0, 0.108 * S],
        [0, guardY - 0.028 * S, 0.098 * S],
        [0, guardY - 0.008 * S, hw * 0.62]
    ];
    const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, [0.011 * S, 0.013 * S, 0.015 * S, 0.013 * S, 0.012 * S], 14, 8, {
        profile: 'rect', aspect: 1.45, normalHint: [1, 0, 0]
    }), 0.12);
    animGroup.add(markNamedPart(makeMesh('whip_knuckle_bow', bowGeo, matCore)));
    bowGeo.dispose();

    const bowGuardPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.072 * S, 0.024 * S, 0.008 * S, 2, 2.4));
    const bowGuardPad = makeMesh('whip_knuckle_bumper', bowGuardPadGeo, matPrimary);
    bowGuardPad.position.set(0, 0.0, 0.114 * S);
    animGroup.add(bowGuardPad);
    bowGuardPadGeo.dispose();

    // 2. Emitter housing, recessed side telemetry bays, winged guard & winch drum
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.emitterThickX, L.emitterH, L.emitterW * 0.72, 0.016 * S, 2, 2.5));
    const housing = markNamedPart(makeMesh('whip_emitter_housing', housingGeo, matCore));
    housing.position.set(0, guardY + 0.056 * S, 0);
    animGroup.add(housing);
    housingGeo.dispose();

    const guardProfile = [
        [-hw, 0.018 * S], [-hw * 0.72, -0.036 * S], [0, -0.044 * S],
        [hw * 0.72, -0.036 * S], [hw, 0.018 * S], [hw * 0.88, 0.068 * S],
        [hw * 0.42, 0.096 * S], [0, 0.106 * S], [-hw * 0.42, 0.096 * S], [-hw * 0.88, 0.068 * S]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardProfile, L.emitterThickX * 0.88, 0.012 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.14);
    const guardMesh = markNamedPart(makeMesh('whip_emitter_guard', guardGeo, matPrimary));
    guardMesh.position.set(0, guardY + 0.022 * S, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const bayW = L.emitterW * 0.42;
    const bayH = L.emitterH * 0.56;
    const bayD = 0.020 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(bayD, bayH, bayW, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' }), 0.12);
        const bay = makeMesh(`whip_side_bay_${tag}`, bayGeo, matTrim);
        bay.position.set(sx * (L.emitterThickX * 0.50 + 0.004 * S), guardY + 0.056 * S, 0);
        animGroup.add(bay);
        bayGeo.dispose();
    }

    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.054 * S], [L.rDrum * 0.92, -0.054 * S], [L.rDrum * 1.05, -0.042 * S],
        [L.rDrum * 0.82, -0.030 * S], [L.rDrum * 0.82, 0.030 * S],
        [L.rDrum * 1.05, 0.042 * S], [L.rDrum * 0.92, 0.054 * S], [0, 0.054 * S]
    ], 16, null, 38), 0.12);
    const drumMesh = markNamedPart(makeMesh('whip_winch_drum', drumGeo, matTrim));
    drumMesh.rotation.z = -Math.PI * 0.5;
    drumMesh.position.set(0, guardY + 0.048 * S, -hw * 0.52);
    animGroup.add(drumMesh);
    drumGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const wingCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.emitterThickX * 0.64, 0.052 * S, 0.038 * S, 0.010 * S, 2, 2.5));
        const wingCap = makeMesh(`emitter_wing_cap_${sz > 0 ? 'f' : 'b'}`, wingCapGeo, matTrim);
        wingCap.position.set(0, guardY + 0.058 * S, sz * (hw - 0.010 * S));
        animGroup.add(wingCap);
        wingCapGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`emitter_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matPrimary);
            riv.position.set(sx * (L.emitterThickX * 0.48), guardY + 0.020 * S, sz * (hw * 0.64));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const telemetryMat = makeCanvasDecal('mat_whip_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 4; i++) {
            const barH = 22 + i * 16;
            ctx2d.fillRect(36 + i * 38, h - 42 - barH, 24, barH);
        }
        ctx2d.fillStyle = '#DCE6F2';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('ARC-9', 36, 62, w - 72);
    }, { width: 256, height: 256, roughness: 0.24, metalness: 0.20, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true });

    mountSurfaceDecal('whip_telemetry_l', housing, telemetryMat, [0.068 * S, 0.068 * S], { face: '+x', surfaceOffset: 0.018 * S, parent: animGroup });
    mountSurfaceDecal('whip_telemetry_r', housing, telemetryMat, [0.068 * S, 0.068 * S], { face: '-x', surfaceOffset: 0.018 * S, parent: animGroup });

    // 3. Emitter nozzle, rotating energy core & magnetic focusing ring
    const nozzleBaseY = guardY + 0.125 * S;
    const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [0.044 * S, -0.016 * S], [0.048 * S, 0.018 * S],
        [0.036 * S, 0.048 * S], [0.042 * S, 0.062 * S], [0.026 * S, 0.072 * S], [0, 0.072 * S]
    ], 16, null, 38), 0.14);
    const nozzleMesh = markNamedPart(makeMesh('whip_emitter_nozzle', nozzleGeo, matPrimary));
    nozzleMesh.position.set(0, nozzleBaseY, 0);
    animGroup.add(nozzleMesh);
    nozzleGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, nozzleBaseY + 0.048 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(makeMesh('whip_core_crystal', gemGeo, matGlow, false));
    gemGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, nozzleBaseY + 0.056 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringGeo = new THREE.TorusGeometry(0.054 * S, 0.008 * S, 8, 18);
    const focusRing = makeMesh('whip_focus_ring', ringGeo, matTrim);
    focusRing.rotation.x = Math.PI * 0.5;
    ringPivot.add(focusRing);
    ringGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3;
        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.020 * S, 0.005 * S, 2, 2.4));
        const lug = makeMesh(`whip_ring_lug_${i}`, lugGeo, matPrimary);
        lug.position.set(Math.cos(ang) * 0.054 * S, 0, Math.sin(ang) * 0.054 * S);
        lug.rotation.y = -ang;
        ringPivot.add(lug);
        lugGeo.dispose();
    }

    // 4. Skinned S-curved energy whip lash + articulated magnetic coil vertebrae
    const whipOriginY = nozzleBaseY + 0.062 * S;
    const whipPivot = markNamedPart(makeBonePivot('whip_pivot', animGroup, [0, whipOriginY, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-55, 55], z: [-55, 55] }
    }));

    const whipPts = [
        [0, 0, 0],
        [0, L.whipLen * 0.22, -0.055 * S],
        [0, L.whipLen * 0.48, -0.018 * S],
        [0, L.whipLen * 0.74, 0.068 * S],
        [0, L.whipLen * 1.00, 0.032 * S]
    ];
    const whipRadii = [
        L.rCableBase,
        L.rCableBase * 0.90,
        L.rCableBase * 0.78,
        L.rCableBase * 0.66,
        L.rCableTip
    ];
    const whipRig = makeSkinnedTube('whip_energy_lash', whipPts, whipRadii, matCable, {
        boneCount: 5, bonePrefix: 'whip', parent: whipPivot, profile: 'round', tubularSeg: 26, radialSeg: 10
    });
    for (const b of whipRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] } });
    }

    const coilGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S], [L.rCoil * 0.82, -0.018 * S], [L.rCoil * 1.05, -0.008 * S],
        [L.rCoil * 1.05, 0.008 * S], [L.rCoil * 0.82, 0.018 * S], [0, 0.018 * S]
    ], 12, null, 36), 0.14);
    const glowBandGeo = new THREE.TorusGeometry(L.rCoil * 0.96, 0.0045 * S, 6, 14);
    for (let i = 1; i < whipRig.bones.length; i++) {
        const bone = whipRig.bones[i];
        const taper = 1.0 - i * 0.12;
        const coilOff = makeOffsetGroup(bone, `whip_coil_${i}_offset`, { rot: [0, 0, 0], pos: [0, 0, 0] });
        const coilMesh = makeMesh(`whip_coil_collar_${i}`, coilGeo, i % 2 === 0 ? matTrim : matPrimary);
        coilMesh.scale.set(taper, taper, taper);
        coilOff.add(coilMesh);
        if (roleProfile.enableEnergyCore) {
            const band = makeMesh(`whip_coil_glow_${i}`, glowBandGeo, matGlow, false);
            band.rotation.x = Math.PI * 0.5;
            band.scale.set(taper, taper, taper);
            coilOff.add(band);
        }
    }
    coilGeo.dispose();
    glowBandGeo.dispose();

    // 5. Articulated Grappling Claw Anchor mounted at whip tip
    const clawHeadGroup = markNamedPart(makeGroup('whip_grapple_head'));
    clawHeadGroup.position.set(whipRig.tipLocalPos[0], whipRig.tipLocalPos[1], whipRig.tipLocalPos[2]);
    whipRig.tipBone.add(clawHeadGroup);

    const headHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rHeadHub * 0.68, -0.022 * S], [L.rHeadHub * 1.08, 0.010 * S],
        [L.rHeadHub * 0.96, 0.048 * S], [L.rHeadHub * 0.58, 0.072 * S], [0, 0.078 * S]
    ], 14, null, 36), 0.14);
    clawHeadGroup.add(makeMesh('grapple_head_hub', headHubGeo, matCore));
    headHubGeo.dispose();

    const tipGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    const tipGem = makeMesh('grapple_tip_core', tipGemGeo, matGlow, false);
    tipGem.position.set(0, 0.074 * S, 0);
    clawHeadGroup.add(tipGem);
    tipGemGeo.dispose();

    const clawPts = [
        [0.012 * S, 0.008 * S],
        [0.068 * S, 0.022 * S],
        [0.096 * S, 0.088 * S],
        [0.056 * S, L.clawLen],
        [0.036 * S, L.clawLen * 0.84],
        [0.054 * S, 0.068 * S],
        [0.012 * S, 0.046 * S]
    ];
    const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawPts, 0.022 * S, 0.006 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.16);
    const angleStart = L.clawCount === 4 ? Math.PI * 0.25 : 0;
    for (let i = 0; i < L.clawCount; i++) {
        const ang = angleStart + (i * Math.PI * 2) / L.clawCount;
        const clawOff = makeOffsetGroup(clawHeadGroup, `grapple_claw_${i}_offset`, { rot: [0, ang, 0], pos: [0, 0, 0] });
        const prong = makeMesh(`grapple_claw_prong_${i}`, clawGeo, i % 2 === 0 ? matPrimary : matTrim);
        clawOff.add(prong);
    }
    clawGeo.dispose();

    if (clawStyle === 'quad_anchor') {
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.016 * S, -0.012 * S], [0.064 * S, -0.028 * S], [0.054 * S, 0.014 * S], [0.018 * S, 0.022 * S]
        ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
        for (const sz of [-1, 1]) {
            const finOff = makeOffsetGroup(clawHeadGroup, `grapple_fin_${sz > 0 ? 'f' : 'b'}_offset`, { rot: [0, sz > 0 ? 0 : Math.PI, 0], pos: [0, 0, 0] });
            finOff.add(makeMesh(`grapple_stabilizer_fin_${sz > 0 ? 'f' : 'b'}`, finGeo, matTrim));
        }
        finGeo.dispose();
    }

    // 6. Pommel lanyard ring + skinned tactical paracord tether
    const pommelRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('whip_pommel_ring', pommelRingGeo, matTrim);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const tetherPivot = markNamedPart(makeBonePivot('tether_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tetherRig = makeSkinnedTube('whip_pommel_tether', [
        [0, 0, 0], [0.006 * S, -0.062 * S, -0.010 * S], [0.010 * S, -0.125 * S, -0.014 * S]
    ], [0.011 * S, 0.014 * S, 0.008 * S], matTether, {
        boneCount: 3, bonePrefix: 'tether', parent: tetherPivot, profile: 'ribbon', aspect: 0.32
    });
    for (const b of tetherRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', whipRig.tipBone, [whipRig.tipLocalPos[0], whipRig.tipLocalPos[1] + L.clawLen, whipRig.tipLocalPos[2]], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}