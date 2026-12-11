// Asset: crowbar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip, +Z hook)
export const meta = {
    id: 'crowbar',
    name: 'Heavy Industrial Crowbar',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'pry_tool', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'tool', 'crowbar', 'melee', 'industrial', 'dwarf_veteran', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'hazard_red', options: ['hazard_red', 'industrial_yellow', 'tactical_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barLength: { type: 'number', group: 'proportion', default: 0.72, min: 0.56, max: 0.92, step: 0.06 },
        hookReach: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.24, step: 0.02 },
        hasStrikerGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Red Prybar', values: { finish: 'hazard_red', accentColor: '', barLength: 0.72, hookReach: 0.18, hasStrikerGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Breacher Bar', values: { finish: 'tactical_steel', accentColor: '', barLength: 0.56, hookReach: 0.14, hasStrikerGuard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Wrecking Bar', values: { finish: 'industrial_yellow', accentColor: '', barLength: 0.92, hookReach: 0.24, hasStrikerGuard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Beacon Bar', values: { finish: 'hazard_red', accentColor: '#00E5FF', barLength: 0.78, hookReach: 0.20, hasStrikerGuard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Utility Stripped Bar', values: { finish: 'industrial_yellow', accentColor: '#FF9E2C', barLength: 0.66, hookReach: 0.22, hasStrikerGuard: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['heavy_pipe_wrench', 'industrial_sledgehammer', 'tactical_flashlight', 'steel_toolbox'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['hazard_red', 'industrial_yellow', 'tactical_steel'], 'hazard_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barLength = clamp(options.barLength, 0.56, 0.92, 0.72);
    const hookReach = clamp(options.hookReach, 0.14, 0.24, 0.18);
    const hasStrikerGuard = options.hasStrikerGuard !== undefined ? Boolean(options.hasStrikerGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, barLength, hookReach, hasStrikerGuard, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        hazard_red: { shaft: '#C93B4B', steel: '#C2CDD8', dark: '#353C46', grip: '#2B3038', strap: '#D4A24C', glow: '#FF9E2C' },
        industrial_yellow: { shaft: '#E0A42B', steel: '#BFCAD6', dark: '#2F353E', grip: '#252A32', strap: '#C93B4B', glow: '#FF9E2C' },
        tactical_steel: { shaft: '#4F5A68', steel: '#CBD6E0', dark: '#292E36', grip: '#3C352E', strap: '#56A846', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.hazard_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.025 * S,
        bolsterX: 0.062 * S,
        bolsterH: 0.064 * S,
        bolsterZ: 0.086 * S,
        barThickX: 0.044 * S,
        barDepthZ: 0.056 * S,
        shaftLen: Math.max(0.28, barLength - 0.34) * S,
        lowerShankLen: 0.115 * S,
        hookReach: hookReach * S,
        rRivet: 0.0085 * S
    });

    const matShaft = makeMat('mat_crowbar_shaft', 'primary_surface', {
        color: pal.shaft, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.46, weathering: 'subtle'
    });
    const matSteel = makeMat('mat_crowbar_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: 'subtle'
    });
    const matDark = makeMat('mat_crowbar_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_crowbar_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matStrap = makeMat('mat_crowbar_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_crowbar_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.hazard_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crowbar_shaft) matByName.mat_crowbar_shaft.color.set(p.shaft);
        if (matByName.mat_crowbar_steel) matByName.mat_crowbar_steel.color.set(p.steel);
        if (matByName.mat_crowbar_dark) matByName.mat_crowbar_dark.color.set(p.dark);
        if (matByName.mat_crowbar_grip) matByName.mat_crowbar_grip.color.set(p.grip);
        if (matByName.mat_crowbar_strap) matByName.mat_crowbar_strap.color.set(p.strap);
        if (matByName.mat_crowbar_core) {
            matByName.mat_crowbar_core.color.set(g);
            setDayEmissive(matByName.mat_crowbar_core, g, 0.30);
            setNightEmissive(matByName.mat_crowbar_core, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matDark, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'crowbar_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const lowerCollarY = gripRes.pommelBottomY - 0.010 * S;
    const lowerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.026 * S], [L.rGrip * 1.18, -0.026 * S], [L.rGrip * 1.38, -0.012 * S],
        [L.rGrip * 1.38, 0.012 * S], [L.rGrip * 1.22, 0.024 * S], [0, 0.024 * S]
    ], 16), 0.12);
    const lowerCollar = markNamedPart(makeMesh('crowbar_lower_collar', lowerCollarGeo, matDark));
    lowerCollar.position.set(0, lowerCollarY, 0);
    animGroup.add(lowerCollar);
    lowerCollarGeo.dispose();

    const lowerShankGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.barThickX * 0.94, L.lowerShankLen, L.barDepthZ * 0.90, 0.008 * S, 2, 2.4, 0.94
    ), 0.12);
    const lowerShankY = lowerCollarY - 0.014 * S - L.lowerShankLen * 0.5;
    const lowerShank = markNamedPart(makeMesh('crowbar_lower_shank', lowerShankGeo, matShaft));
    lowerShank.position.set(0, lowerShankY, 0);
    animGroup.add(lowerShank);
    lowerShankGeo.dispose();

    const chiselBaseY = lowerShankY - L.lowerShankLen * 0.5 + 0.018 * S;
    const chiselBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, 0], [0.022 * S, 0], [0.018 * S, -0.048 * S],
        [-0.018 * S, -0.088 * S], [-0.044 * S, -0.098 * S], [-0.056 * S, -0.072 * S],
        [-0.030 * S, -0.034 * S]
    ], L.barThickX * 1.08, 0.006 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.14);
    const chiselBody = markNamedPart(makeMesh('crowbar_chisel_body', chiselBodyGeo, matShaft));
    chiselBody.position.set(0, chiselBaseY, 0);
    animGroup.add(chiselBody);
    chiselBodyGeo.dispose();

    const chiselTipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.020 * S, -0.072 * S], [-0.046 * S, -0.104 * S], [-0.074 * S, -0.130 * S],
        [-0.086 * S, -0.118 * S], [-0.062 * S, -0.082 * S], [-0.042 * S, -0.064 * S]
    ], L.barThickX * 1.18, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.18);
    const chiselTip = markNamedPart(makeMesh('crowbar_chisel_tip', chiselTipGeo, matSteel));
    chiselTip.position.set(0, chiselBaseY, 0);
    animGroup.add(chiselTip);
    chiselTipGeo.dispose();

    const bolsterY = gripRes.topY + 0.022 * S;
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.bolsterZ * 0.46, -L.bolsterH * 0.5], [L.bolsterZ * 0.50, -L.bolsterH * 0.5],
        [L.bolsterZ * 0.56, 0], [L.bolsterZ * 0.44, L.bolsterH * 0.5],
        [-L.bolsterZ * 0.42, L.bolsterH * 0.5], [-L.bolsterZ * 0.52, 0]
    ], L.bolsterX, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const bolsterMesh = markNamedPart(makeMesh('crowbar_upper_bolster', bolsterGeo, matDark));
    bolsterMesh.position.set(0, bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const coreBezelGeo = makeRoundedBox(0.032 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    const coreBezel = markNamedPart(makeMesh('crowbar_beacon_bezel', coreBezelGeo, matSteel));
    coreBezel.position.set(0, bolsterY, L.bolsterZ * 0.46);
    animGroup.add(coreBezel);
    coreBezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bolsterY, L.bolsterZ * 0.55], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    corePivot.add(makeMesh('crowbar_beacon_core', coreGemGeo, matCore, false));
    coreGemGeo.dispose();

    const shaftBotY = bolsterY + L.bolsterH * 0.5 - 0.016 * S;
    const shaftCenterY = shaftBotY + L.shaftLen * 0.5;
    const shaftTopY = shaftBotY + L.shaftLen;
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.barThickX, L.shaftLen, L.barDepthZ, 0.009 * S, 2, 2.45, 1.08
    ), 0.12);
    const shaftMesh = markNamedPart(makeMesh('crowbar_main_shaft', shaftGeo, matShaft));
    shaftMesh.position.set(0, shaftCenterY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const fullerH = L.shaftLen * 0.48;
    const fullerY = shaftBotY + L.shaftLen * 0.36;
    for (const [idx, sgn] of [-1, 1].entries()) {
        const fullerGeo = makeRecessedPanel(
            0.012 * S, fullerH, L.barDepthZ * 0.56, 0.006 * S, 0.005 * S, 0.003 * S,
            { upAxis: sgn > 0 ? '+x' : '-x' }
        );
        const fuller = makeMesh(`crowbar_fuller_${idx === 0 ? 'r' : 'l'}`, fullerGeo, matDark);
        fuller.position.set(sgn * (L.barThickX * 0.5 + 0.002 * S), fullerY, 0);
        animGroup.add(fuller);
        fullerGeo.dispose();
    }

    const stencilMat = makeCanvasDecal('mat_crowbar_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E0A42B';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 + 6, 32);
            ctx2d.lineTo(i * 44 - 16, 32);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PRY-720', w * 0.5, h * 0.54, w * 0.86);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('FORGED CR-V', w * 0.5, h * 0.82, w * 0.84);
    }, { width: 256, height: 192, roughness: 0.48, metalness: 0.15 });

    const decalOffsetY = (shaftBotY + L.shaftLen * 0.78) - shaftCenterY;
    mountSurfaceDecal('crowbar_stencil_l', shaftMesh, stencilMat, [L.barDepthZ * 0.72, 0.056 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0, decalOffsetY], parent: animGroup
    });
    mountSurfaceDecal('crowbar_stencil_r', shaftMesh, stencilMat, [L.barDepthZ * 0.72, 0.056 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [0, decalOffsetY], parent: animGroup
    });

    const neckCollarY = shaftTopY - 0.010 * S;
    const neckCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.barThickX * 1.24, 0.052 * S, L.barDepthZ * 1.24, 0.009 * S, 2, 2.4
    ), 0.14);
    const neckCollar = markNamedPart(makeMesh('crowbar_neck_collar', neckCollarGeo, matDark));
    neckCollar.position.set(0, neckCollarY, 0);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        for (const [ri, rz] of [-0.018 * S, 0.018 * S].entries()) {
            const bRiv = makeMesh(`crowbar_bolster_rivet_${tag}_${ri}`, rivetGeo, matSteel);
            bRiv.position.set(sx * (L.bolsterX * 0.50), bolsterY, rz);
            animGroup.add(bRiv);
            const nRiv = makeMesh(`crowbar_neck_rivet_${tag}_${ri}`, rivetGeo, matSteel);
            nRiv.position.set(sx * (L.barThickX * 0.62), neckCollarY, rz * 0.85);
            animGroup.add(nRiv);
        }
    }
    rivetGeo.dispose();

    const hookBaseY = neckCollarY + 0.010 * S;
    const hr = L.hookReach;
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.026 * S, 0],
        [0.026 * S, 0],
        [0.030 * S, 0.072 * S],
        [hr * 0.38, 0.118 * S],
        [hr * 0.68, 0.120 * S],
        [hr * 0.86, 0.082 * S],
        [hr * 1.02, 0.106 * S],
        [hr * 0.72, 0.184 * S],
        [0.028 * S, 0.188 * S],
        [-0.032 * S, 0.114 * S]
    ], L.barThickX * 0.98, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16);
    const archMesh = markNamedPart(makeMesh('crowbar_gooseneck_arch', archGeo, matShaft));
    archMesh.position.set(0, hookBaseY, 0);
    animGroup.add(archMesh);
    archGeo.dispose();

    const heelGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.barThickX * 1.18, 0.034 * S, hr * 0.52, 0.008 * S, 2, 2.4
    ), 0.16);
    const heelMesh = markNamedPart(makeMesh('crowbar_fulcrum_heel', heelGeo, matSteel));
    heelMesh.position.set(0, hookBaseY + 0.184 * S, hr * 0.34);
    heelMesh.rotation.x = 0.06;
    animGroup.add(heelMesh);
    heelGeo.dispose();

    const ribGeo = makeRoundedBox(L.barThickX * 1.24, 0.014 * S, 0.012 * S, 0.003 * S, 2, 2.3);
    for (const [idx, dz] of [-0.024 * S, 0, 0.024 * S].entries()) {
        const rib = makeMesh(`crowbar_heel_rib_${idx}`, ribGeo, matDark);
        rib.position.set(0, hookBaseY + 0.198 * S - dz * 0.06, hr * 0.34 + dz);
        rib.rotation.x = 0.06;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const clawWebGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.barThickX * 1.04, 0.036 * S, 0.034 * S, 0.006 * S, 2, 2.4
    ), 0.14);
    const clawWeb = markNamedPart(makeMesh('crowbar_claw_web', clawWebGeo, matDark));
    clawWeb.position.set(0, hookBaseY + 0.094 * S, hr * 0.92);
    clawWeb.rotation.x = 0.72;
    animGroup.add(clawWeb);
    clawWebGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [hr * 0.80, 0.096 * S],
        [hr * 0.98, 0.112 * S],
        [hr * 1.24, 0.048 * S],
        [hr * 1.16, 0.034 * S],
        [hr * 0.90, 0.072 * S]
    ], L.barThickX * 0.38, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.18);
    for (const sx of [-1, 1]) {
        const prong = markNamedPart(makeMesh(`crowbar_claw_prong_${sx > 0 ? 'l' : 'r'}`, prongGeo, matSteel));
        prong.position.set(sx * (L.barThickX * 0.34), hookBaseY, 0);
        animGroup.add(prong);
    }
    prongGeo.dispose();

    if (hasStrikerGuard) {
        const bowPts = [
            [0, bolsterY - 0.006 * S, L.bolsterZ * 0.36],
            [0, bolsterY - 0.020 * S, L.bolsterZ * 0.56 + 0.046 * S],
            [0, 0, L.bolsterZ * 0.56 + 0.056 * S],
            [0, lowerCollarY + 0.018 * S, L.bolsterZ * 0.56 + 0.044 * S],
            [0, lowerCollarY, L.rGrip * 0.95]
        ];
        const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, [0.013 * S, 0.015 * S, 0.016 * S, 0.015 * S, 0.013 * S], 18, 8, {
            profile: 'rect', aspect: 0.72, normalHint: [1, 0, 0]
        }), 0.14);
        animGroup.add(markNamedPart(makeMesh('crowbar_striker_guard', bowGeo, matDark)));
        bowGeo.dispose();

        const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
        for (const [si, sy] of [0.052 * S, -0.052 * S].entries()) {
            const stud = makeMesh(`crowbar_striker_stud_${si}`, studGeo, matSteel);
            stud.position.set(0, sy, L.bolsterZ * 0.56 + 0.068 * S);
            animGroup.add(stud);
        }
        studGeo.dispose();
    }

    const eyeletGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
    const eyelet = markNamedPart(makeMesh('crowbar_lanyard_eyelet', eyeletGeo, matSteel));
    eyelet.position.set(0, lowerCollarY, -(L.rGrip * 1.36));
    eyelet.rotation.y = Math.PI * 0.5;
    animGroup.add(eyelet);
    eyeletGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, lowerCollarY - 0.006 * S, -(L.rGrip * 1.48)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const lanyard = makeSkinnedTube('crowbar_lanyard', [
        [0, 0, 0],
        [0.006 * S, -0.062 * S, -0.014 * S],
        [0.010 * S, -0.128 * S, -0.022 * S]
    ], [0.012 * S, 0.015 * S, 0.009 * S], matStrap, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    const toggleGeo = makeRoundedBox(0.020 * S, 0.022 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const toggle = makeMesh('crowbar_lanyard_toggle', toggleGeo, matDark);
    toggle.position.set(lanyard.tipLocalPos[0], lanyard.tipLocalPos[1], lanyard.tipLocalPos[2]);
    lanyard.tipBone.add(toggle);
    toggleGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, shaftCenterY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, hookBaseY + 0.042 * S, hr * 1.20], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_crowbar_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}