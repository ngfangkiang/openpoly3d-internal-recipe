// Asset: sawblade_machete | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi industrial sawblade machete with serrated spine, rotary saw disc core, knuckle bow, and skinned wrist lanyard.

export const meta = {
    id: 'sawblade_machete',
    name: 'Sawblade Machete',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'serrated_cleaver', 'energy_core'],
    sceneTags: ['weapon', 'machete', 'sawblade', 'cleaver', 'scrap', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.68, min: 0.54, max: 0.84, step: 0.06 },
        sawToothCount: { type: 'number', group: 'structure', default: 10, min: 6, max: 14, step: 2 },
        hasKnuckleGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Ripper', values: { rarity: 'epic', accentColor: '', bladeLength: 0.68, sawToothCount: 10, hasKnuckleGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scrap Brush Cleaver', values: { rarity: 'common', accentColor: '', bladeLength: 0.54, sawToothCount: 6, hasKnuckleGuard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Forge Shredder', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.84, sawToothCount: 14, hasKnuckleGuard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Molten Night Saw', values: { rarity: 'legendary', accentColor: '#FF6B00', bladeLength: 0.72, sawToothCount: 12, hasKnuckleGuard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cryo Salvage Blade', values: { rarity: 'rare', accentColor: '#00E5FF', bladeLength: 0.62, sawToothCount: 8, hasKnuckleGuard: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['scrap_spiked_buckler', 'wasteland_pipe_wrench', 'rust_nail_bat', 'hazard_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeCogPoints, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.54, 0.84, 0.68);
    const sawToothCount = clampInt(options.sawToothCount, 6, 14, 10);
    const hasKnuckleGuard = options.hasKnuckleGuard !== undefined ? Boolean(options.hasKnuckleGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, sawToothCount, hasKnuckleGuard, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { blade: '#A2AEB8', disc: '#8C96A0', guard: '#525964', chassis: '#464C56', grip: '#5A3A22', strap: '#6E4726', glow: '#FF9E2C', hazard: '#D4A24C' },
        rare: { blade: '#B8C4D0', disc: '#CBD6E2', guard: '#3B6E8C', chassis: '#2F3A48', grip: '#443228', strap: '#2F6FD6', glow: '#00E5FF', hazard: '#48B8E8' },
        epic: { blade: '#C2CCD6', disc: '#DCE4EC', guard: '#D4A24C', chassis: '#3A414A', grip: '#5A3A22', strap: '#C93B4B', glow: '#FF9E2C', hazard: '#F2B830' },
        legendary: { blade: '#D4DCE4', disc: '#E8EEF4', guard: '#C97B2B', chassis: '#2B3038', grip: '#3E281C', strap: '#C93B4B', glow: '#FF5E1A', hazard: '#FF8A2B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.23 * S,
        rGrip: 0.025 * S,
        guardThickX: 0.068 * S,
        guardH: 0.072 * S,
        guardFwdZ: 0.115 * S,
        guardBackZ: 0.088 * S,
        bladeLen: bladeLength * S,
        bladeThickX: 0.044 * S,
        spineThickX: 0.056 * S,
        bladeWBase: 0.125 * S,
        bladeWMax: 0.195 * S,
        toothCount: sawToothCount,
        discTeeth: Math.max(8, sawToothCount + 2),
        rSawDisc: 0.112 * S,
        rSawInner: 0.082 * S,
        discThickX: 0.026 * S,
        rHub: 0.036 * S,
        rRivet: 0.010 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset });
    const matSawDisc = makeMat('mat_wpn_saw_disc', 'metal_hardware', { color: pal.disc, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94, aoAxis: 'radial_x' });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', { color: pal.guard, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86 });
    const matChassis = makeMat('mat_wpn_chassis', 'primary_surface', { color: pal.chassis, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78, microKind: 'panel_lines' });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matStrap = makeMat('mat_wpn_strap', 'cloth_accent', { color: pal.strap, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_wpn_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_saw_disc) matByName.mat_wpn_saw_disc.color.set(p.disc);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_chassis) matByName.mat_wpn_chassis.color.set(p.chassis);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_strap) matByName.mat_wpn_strap.color.set(p.strap);
        if (matByName.mat_wpn_glow) {
            matByName.mat_wpn_glow.color.set(g);
            setDayEmissive(matByName.mat_wpn_glow, g, 0.35);
            setNightEmissive(matByName.mat_wpn_glow, g, 1.55);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const guardY = gripRes.topY + 0.020 * S;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.guardBackZ, -0.022 * S],
        [L.guardFwdZ, -0.026 * S],
        [L.guardFwdZ * 1.06, 0.024 * S],
        [L.guardFwdZ * 0.56, 0.044 * S],
        [-L.guardBackZ * 0.72, 0.042 * S],
        [-L.guardBackZ * 1.04, 0.016 * S]
    ], L.guardThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_bolster_guard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.90, 0.095 * S, L.bladeWBase * 1.04, 0.012 * S, 2, 2.45));
    const clampMesh = markNamedPart(makeMesh('weapon_tang_clamp', clampGeo, matChassis));
    clampMesh.position.set(0, guardY + 0.056 * S, 0.008 * S);
    animGroup.add(clampMesh);
    clampGeo.dispose();

    const bladeBaseY = guardY + 0.032 * S;
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.052 * S, 0],
        [0.068 * S, 0],
        [0.092 * S, L.bladeLen * 0.22],
        [L.bladeWMax * 0.62, L.bladeLen * 0.42],
        [L.bladeWMax * 0.80, L.bladeLen * 0.66],
        [L.bladeWMax * 0.72, L.bladeLen * 0.88],
        [0.026 * S, L.bladeLen],
        [-0.058 * S, L.bladeLen * 0.93],
        [-0.068 * S, L.bladeLen * 0.55],
        [-0.062 * S, L.bladeLen * 0.18]
    ], L.bladeThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.15);
    const bladeMesh = markNamedPart(makeMesh('weapon_machete_blade', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spineLen = L.bladeLen * 0.82;
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spineThickX, spineLen, 0.034 * S, 0.009 * S, 2, 2.45));
    const spineMesh = markNamedPart(makeMesh('weapon_spine_bar', spineGeo, matChassis));
    spineMesh.position.set(0, bladeBaseY + L.bladeLen * 0.47, -0.056 * S);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const toothStartY = bladeBaseY + L.bladeLen * 0.14;
    const toothSpanY = L.bladeLen * 0.72;
    const toothStepY = toothSpanY / L.toothCount;
    const toothH = toothStepY * 0.78;
    const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.012 * S, -toothH * 0.48],
        [0.012 * S, toothH * 0.48],
        [-0.036 * S, toothH * 0.34],
        [-0.022 * S, -toothH * 0.22]
    ], L.bladeThickX * 0.68, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    for (let i = 0; i < L.toothCount; i++) {
        const ty = toothStartY + (i + 0.5) * toothStepY;
        const tooth = makeMesh(`saw_spine_tooth_${i}`, toothGeo, matSawDisc);
        tooth.position.set(0, ty, -0.072 * S);
        animGroup.add(tooth);
    }
    toothGeo.dispose();

    const sawHubY = bladeBaseY + L.bladeLen * 0.54;
    const sawHubZ = L.bladeWMax * 0.46;

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, sawHubY, sawHubZ], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 28, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const discGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.discTeeth, L.rSawDisc, L.rSawInner, 0.46),
        L.discThickX, 0.004 * S, { axis: 'x', bevelSegments: 2 }
    ), 0.16);
    corePivot.add(markNamedPart(makeMesh('weapon_saw_disc', discGeo, matSawDisc)));
    discGeo.dispose();

    const hubCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.rHub * 1.42, L.rHub * 1.42, 0.008 * S, 2, 2.4));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rHub * 0.62, 0)));
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const cap = makeMesh(`saw_arbor_cap_${sideTag}`, hubCapGeo, matGuard);
        cap.position.set(sx * (L.bladeThickX * 0.5 + 0.014 * S), 0, 0);
        corePivot.add(cap);

        const gem = makeMesh(`saw_core_gem_${sideTag}`, coreGemGeo, matGlow, false);
        gem.position.set(sx * (L.bladeThickX * 0.5 + 0.024 * S), 0, 0);
        corePivot.add(gem);
    }
    hubCapGeo.dispose();
    coreGemGeo.dispose();

    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.21 * S, 0.115 * S, 0.006 * S, 2, 2.45));
    const recessY = bladeBaseY + L.bladeLen * 0.28;
    const recessZ = 0.022 * S;
    let shroudLeft = null;
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const shroud = makeMesh(`blade_drive_shroud_${sideTag}`, shroudGeo, matChassis);
        shroud.position.set(sx * (L.bladeThickX * 0.5 + 0.005 * S), sawHubY - 0.022 * S, sawHubZ - 0.032 * S);
        animGroup.add(shroud);
        if (sx > 0) shroudLeft = shroud;

        const recGeo = makeRecessedPanel(0.014 * S, 0.155 * S, 0.068 * S, 0.011 * S, 0.006 * S, 0.003 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const recMesh = makeMesh(`blade_vent_recess_${sideTag}`, recGeo, matChassis);
        recMesh.position.set(sx * (L.bladeThickX * 0.5 + 0.003 * S), recessY, recessZ);
        animGroup.add(recMesh);
        recGeo.dispose();

        makeStrutBetween(
            `blade_drive_conduit_${sideTag}`,
            [sx * (L.guardThickX * 0.42), guardY + 0.056 * S, -0.022 * S],
            [sx * (L.bladeThickX * 0.5 + 0.008 * S), sawHubY - 0.068 * S, sawHubZ - 0.055 * S],
            0.0085 * S,
            matGuard,
            { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
        );
    }
    shroudGeo.dispose();

    const ventFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.036 * S, -0.048 * S], [0.030 * S, -0.032 * S], [0.026 * S, 0.042 * S], [-0.032 * S, 0.054 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    const ventFinR = makeMesh('weapon_exhaust_fin_r', ventFinGeo, matGuard);
    ventFinR.position.set(-(L.bladeThickX * 0.5 + 0.016 * S), sawHubY + 0.018 * S, sawHubZ - 0.042 * S);
    animGroup.add(ventFinR);
    ventFinGeo.dispose();

    const decalMat = makeCanvasDecal('mat_wpn_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.chassis;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 22, 0);
            ctx2d.lineTo(i - 42, h * 0.32);
            ctx2d.lineTo(i - 64, h * 0.32);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SAW-09', w * 0.5, h * 0.66, w * 0.80);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.24 });
    if (shroudLeft) {
        mountSurfaceDecal('weapon_hazard_plate', shroudLeft, decalMat, [0.088 * S, 0.145 * S], {
            face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        for (const [idx, rz] of [-0.044 * S, 0.056 * S].entries()) {
            const riv = makeMesh(`bolster_rivet_${sTag}_${idx}`, rivetGeo, matSawDisc);
            riv.position.set(sx * (L.guardThickX * 0.49), guardY + 0.008 * S, rz);
            animGroup.add(riv);
        }
        for (const [idx, ry] of [sawHubY - 0.095 * S, sawHubY + 0.055 * S].entries()) {
            const bolt = makeMesh(`shroud_bolt_${sTag}_${idx}`, rivetGeo, matGuard);
            bolt.position.set(sx * (L.bladeThickX * 0.5 + 0.014 * S), ry, sawHubZ - 0.068 * S);
            animGroup.add(bolt);
        }
    }

    if (hasKnuckleGuard) {
        const pommelAnchorY = gripRes.pommelBottomY + 0.032 * S;
        const bowPts = [
            [0, guardY - 0.010 * S, L.guardFwdZ * 0.90],
            [0, guardY - 0.048 * S, L.guardFwdZ * 1.12],
            [0, 0.0, L.guardFwdZ * 1.16],
            [0, pommelAnchorY + 0.025 * S, L.guardFwdZ * 0.92],
            [0, pommelAnchorY, 0.016 * S]
        ];
        const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, 0.016 * S, 16, 8, {
            profile: 'strap', aspect: 0.52, normalHint: [1, 0, 0]
        }), 0.12);
        animGroup.add(markNamedPart(makeMesh('weapon_knuckle_bow', bowGeo, matGuard)));
        bowGeo.dispose();

        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.115 * S, 0.022 * S, 0.007 * S, 2, 2.45));
        const plateMesh = makeMesh('weapon_knuckle_shield', plateGeo, matChassis);
        plateMesh.position.set(0, 0.004 * S, L.guardFwdZ * 1.16);
        animGroup.add(plateMesh);
        plateGeo.dispose();

        const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
        for (const [idx, sy] of [-0.036 * S, 0.004 * S, 0.044 * S].entries()) {
            const stud = makeMesh(`knuckle_stud_${idx}`, studGeo, matSawDisc);
            stud.position.set(0, sy, L.guardFwdZ * 1.28);
            animGroup.add(stud);
        }
        studGeo.dispose();
    }
    rivetGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const lanyard = makeSkinnedTube('weapon_wrist_lanyard', [
        [0, 0, 0], [0.008 * S, -0.058 * S, -0.012 * S], [0.014 * S, -0.125 * S, -0.018 * S]
    ], [0.014 * S, 0.020 * S, 0.009 * S], matStrap, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.25
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + L.bladeLen, 0.026 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}