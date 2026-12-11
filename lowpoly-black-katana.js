// Asset: lowpoly_black_katana | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip, +Z cutting edge)

export const meta = {
    id: 'lowpoly_black_katana',
    name: 'Low-Poly Black Katana',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'katana', 'black', 'samurai', 'assassin', 'lowpoly', 'vinyl_chibi'],
    region: ['feudal_japan'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.90, min: 0.70, max: 1.08, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.17, min: 0.13, max: 0.21, step: 0.02 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Ronin Katana', values: { rarity: 'epic', accentColor: '', bladeLength: 0.90, guardWidth: 0.17, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Shadow Wakizashi', values: { rarity: 'rare', accentColor: '', bladeLength: 0.70, guardWidth: 0.13, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Onyx Odachi', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.08, guardWidth: 0.21, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cursed Nightblade', values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.94, guardWidth: 0.17, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gilded Shogun Blade', values: { rarity: 'legendary', accentColor: '#FF9E2C', bladeLength: 0.82, guardWidth: 0.19, hasPommelTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['shadow_shinobi_ronin', 'lacquered_katana_stand', 'oni_war_mask', 'crimson_kunai_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox,
        makeTaperedTube, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.70, 1.08, 0.90);
    const guardWidth = clamp(options.guardWidth, 0.13, 0.21, 0.17);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#232832', edge: '#9CA8B8', spine: '#171A21', guard: '#48505E', trim: '#8E99A8', samegawa: '#2E343E', grip: '#1E2128', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { blade: '#1B1F27', edge: '#B6C2D0', spine: '#13161C', guard: '#2B303A', trim: '#C84B5A', samegawa: '#29222B', grip: '#1A1C22', tassel: '#C93B4B', glow: '#FF3B6B' },
        legendary: { blade: '#161920', edge: '#D6DEE8', spine: '#101218', guard: '#252932', trim: '#D4A24C', samegawa: '#302620', grip: '#191B20', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        rGrip: 0.025 * S,
        tsubaW: guardWidth * S,
        tsubaThickY: 0.024 * S,
        habakiH: 0.068 * S,
        habakiThickX: 0.044 * S,
        habakiDepthZ: 0.092 * S,
        bladeLen: bladeLength * S,
        bladeWidthZ: 0.082 * S,
        bladeThickX: 0.030 * S,
        bladeCurveZ: 0.068 * S,
        rCore: 0.028 * S
    });

    const matBlade = makeMat('mat_katana_blade', 'metal_hardware', { color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matEdge = makeMat('mat_katana_edge', 'metal_hardware', { color: pal.edge, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matSpine = makeMat('mat_katana_spine', 'metal_hardware', { color: pal.spine, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matGuard = makeMat('mat_katana_guard', 'metal_hardware', { color: pal.guard, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matTrim = makeMat('mat_katana_trim', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matSamegawa = makeMat('mat_katana_samegawa', 'primary_surface', { color: pal.samegawa, roughness: 0.56, metalness: 0.04, microKind: 'scales' });
    const matGrip = makeMat('mat_katana_grip', 'secondary_trim', { color: pal.grip, roughness: 0.78, metalness: 0.03, microKind: 'leather' });
    const matTassel = makeMat('mat_katana_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_katana_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_katana_blade) matByName.mat_katana_blade.color.set(p.blade);
        if (matByName.mat_katana_edge) matByName.mat_katana_edge.color.set(p.edge);
        if (matByName.mat_katana_spine) matByName.mat_katana_spine.color.set(p.spine);
        if (matByName.mat_katana_guard) matByName.mat_katana_guard.color.set(p.guard);
        if (matByName.mat_katana_trim) matByName.mat_katana_trim.color.set(p.trim);
        if (matByName.mat_katana_samegawa) matByName.mat_katana_samegawa.color.set(p.samegawa);
        if (matByName.mat_katana_grip) matByName.mat_katana_grip.color.set(p.grip);
        if (matByName.mat_katana_tassel) matByName.mat_katana_tassel.color.set(p.tassel);
        if (matByName.mat_katana_gem) {
            matByName.mat_katana_gem.color.set(g);
            setDayEmissive(matByName.mat_katana_gem, g, 0.30);
            setNightEmissive(matByName.mat_katana_gem, g, 1.50);
        }
    });

    const gripBotY = -L.gripLen * 0.5;
    const gripTopY = L.gripLen * 0.5;

    const evalGripRadius = (y) => {
        const t = (y - gripBotY) / L.gripLen;
        const waist = Math.sin(t * Math.PI);
        return L.rGrip * (1.08 - 0.14 * waist);
    };

    const tsukaCoreGeo = makeLatheProfile([
        [0, gripBotY - 0.012 * S],
        [L.rGrip * 1.08, gripBotY],
        [L.rGrip * 0.96, 0],
        [L.rGrip * 1.08, gripTopY],
        [0, gripTopY + 0.012 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('tsuka_core', tsukaCoreGeo, matSamegawa)));
    tsukaCoreGeo.dispose();

    const wrapAGeo = wrapRibbonOnSurface((y) => evalGripRadius(y) + 0.002 * S, gripBotY + 0.018 * S, gripTopY - 0.018 * S, {
        turns: 4.5, samples: 44, thickness: 0.006 * S, width: 0.017 * S, embed: 0.001 * S, startDeg: 0, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('tsuka_wrap_a', wrapAGeo, matGrip)));
    wrapAGeo.dispose();

    const wrapBGeo = wrapRibbonOnSurface((y) => evalGripRadius(y) + 0.0045 * S, gripBotY + 0.018 * S, gripTopY - 0.018 * S, {
        turns: -4.5, samples: 44, thickness: 0.0055 * S, width: 0.015 * S, embed: 0.001 * S, startDeg: 180, profile: 'strap'
    });
    animGroup.add(makeMesh('tsuka_wrap_b', wrapBGeo, matGrip));
    wrapBGeo.dispose();

    const fuchiGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, gripTopY - 0.022 * S],
        [L.rGrip * 1.38, gripTopY - 0.020 * S],
        [L.rGrip * 1.46, gripTopY + 0.006 * S],
        [L.rGrip * 1.32, gripTopY + 0.022 * S],
        [0, gripTopY + 0.024 * S]
    ], 10), 0.12);
    animGroup.add(markNamedPart(makeMesh('tsuka_fuchi', fuchiGeo, matGuard)));
    fuchiGeo.dispose();

    const kashiraGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, gripBotY - 0.032 * S],
        [L.rGrip * 1.24, gripBotY - 0.024 * S],
        [L.rGrip * 1.48, gripBotY - 0.002 * S],
        [L.rGrip * 1.36, gripBotY + 0.022 * S],
        [0, gripBotY + 0.024 * S]
    ], 10), 0.12);
    animGroup.add(markNamedPart(makeMesh('tsuka_kashira', kashiraGeo, matGuard)));
    kashiraGeo.dispose();

    const kashiraRimGeo = new THREE.TorusGeometry(L.rGrip * 1.44, 0.0055 * S, 6, 12);
    const kashiraRim = makeMesh('tsuka_kashira_rim', kashiraRimGeo, matTrim);
    kashiraRim.rotation.x = Math.PI * 0.5;
    kashiraRim.position.set(0, gripBotY - 0.004 * S, 0);
    animGroup.add(kashiraRim);
    kashiraRimGeo.dispose();

    const menukiGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.044 * S, 0.020 * S, 0.004 * S, 2, 2.4));
    const menukiL = makeMesh('tsuka_menuki_l', menukiGeo, matTrim);
    menukiL.position.set(L.rGrip * 1.06, 0.032 * S, 0);
    animGroup.add(menukiL);
    const menukiR = makeMesh('tsuka_menuki_r', menukiGeo, matTrim);
    menukiR.position.set(-L.rGrip * 1.06, -0.028 * S, 0);
    animGroup.add(menukiR);
    menukiGeo.dispose();

    const mekugiGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, L.rGrip * 2.55, 8);
    const mekugiPin = makeMesh('tsuka_mekugi_pin', mekugiGeo, matTrim);
    mekugiPin.rotation.z = Math.PI * 0.5;
    mekugiPin.position.set(0, gripTopY - 0.048 * S, 0);
    animGroup.add(mekugiPin);
    mekugiGeo.dispose();

    const clawBotY = gripBotY - 0.088 * S;
    for (const sx of [-1, 1]) {
        const clawGeo = makeTaperedTube([
            [sx * 0.024 * S, gripBotY - 0.016 * S, 0],
            [sx * 0.042 * S, gripBotY - 0.054 * S, 0],
            [sx * 0.018 * S, clawBotY + 0.004 * S, 0]
        ], [0.009 * S, 0.008 * S, 0.007 * S], 10, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`pommel_claw_${sx > 0 ? 'l' : 'r'}`, clawGeo, matTrim));
        clawGeo.dispose();
    }

    const cageRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
    const cageRing = makeMesh('pommel_cage_ring', cageRingGeo, matGuard);
    cageRing.position.set(0, clawBotY, 0);
    animGroup.add(cageRing);
    cageRingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, gripBotY - 0.056 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.14);
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const tsubaY = gripTopY + 0.032 * S;
    const seppaGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S],
        [L.rGrip * 1.65, -0.006 * S],
        [L.rGrip * 1.65, 0.006 * S],
        [0, 0.008 * S]
    ], 12, [0.85, 1, 1.25]), 0.10);
    const seppaLower = makeMesh('seppa_lower', seppaGeo, matTrim);
    seppaLower.position.set(0, tsubaY - L.tsubaThickY * 0.5 - 0.004 * S, 0);
    animGroup.add(seppaLower);
    const seppaUpper = makeMesh('seppa_upper', seppaGeo, matTrim);
    seppaUpper.position.set(0, tsubaY + L.tsubaThickY * 0.5 + 0.004 * S, 0);
    animGroup.add(seppaUpper);
    seppaGeo.dispose();

    const tw = L.tsubaW * 0.5;
    const td = L.tsubaW * 0.62;
    const tsubaPts = [
        [-tw * 0.52, td], [tw * 0.52, td],
        [tw, td * 0.52], [tw * 0.84, 0], [tw, -td * 0.52],
        [tw * 0.52, -td], [-tw * 0.52, -td],
        [-tw, -td * 0.52], [-tw * 0.84, 0], [-tw, td * 0.52]
    ];
    const tsubaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tsubaPts, L.tsubaThickY, 0.006 * S, {
        axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.15);
    const tsubaMesh = markNamedPart(makeMesh('weapon_tsuba', tsubaGeo, matGuard));
    tsubaMesh.position.set(0, tsubaY, 0);
    animGroup.add(tsubaMesh);
    tsubaGeo.dispose();

    const tsubaInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tsubaW * 0.66, L.tsubaThickY + 0.008 * S, L.tsubaW * 0.82, 0.006 * S, 2, 2.4));
    const tsubaInlay = makeMesh('tsuba_inner_frame', tsubaInlayGeo, matTrim);
    tsubaInlay.position.set(0, tsubaY, 0);
    animGroup.add(tsubaInlay);
    tsubaInlayGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    const studOffsets = [
        [tw * 0.68, td * 0.68], [-tw * 0.68, td * 0.68],
        [tw * 0.68, -td * 0.68], [-tw * 0.68, -td * 0.68]
    ];
    for (let i = 0; i < studOffsets.length; i++) {
        const [sx, sz] = studOffsets[i];
        const stud = makeMesh(`tsuba_stud_${i}`, studGeo, matTrim);
        stud.position.set(sx, tsubaY, sz);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const habakiY = tsubaY + L.tsubaThickY * 0.5 + L.habakiH * 0.5 + 0.004 * S;
    const habakiGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.habakiDepthZ * 0.48, -L.habakiH * 0.52],
        [L.habakiDepthZ * 0.52, -L.habakiH * 0.52],
        [L.habakiDepthZ * 0.45, L.habakiH * 0.5],
        [-L.habakiDepthZ * 0.44, L.habakiH * 0.5]
    ], L.habakiThickX, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    const habakiMesh = markNamedPart(makeMesh('weapon_habaki', habakiGeo, matTrim));
    habakiMesh.position.set(0, habakiY, 0);
    animGroup.add(habakiMesh);
    habakiGeo.dispose();

    const kamonMat = makeCanvasDecal('mat_katana_kamon', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = pal.blade;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - h * 0.26);
        ctx2d.lineTo(cx + w * 0.22, cy);
        ctx2d.lineTo(cx, cy + h * 0.26);
        ctx2d.lineTo(cx - w * 0.22, cy);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.blade;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.30, clipCircle: true });
    mountSurfaceDecal('habaki_kamon_decal', habakiMesh, kamonMat, [0.048 * S, 0.048 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const bladeBaseY = habakiY + L.habakiH * 0.36;
    const evalCurveZ = (t) => -L.bladeCurveZ * t * t;
    const evalHalfW = (t) => L.bladeWidthZ * 0.5 * (1.0 - 0.18 * t);

    const bladePts = [];
    const steps = 10;
    for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * 0.88;
        const y = t * L.bladeLen;
        bladePts.push([evalCurveZ(t) + evalHalfW(t), y]);
    }
    const tipZ = evalCurveZ(1.0) - L.bladeWidthZ * 0.16;
    bladePts.push([tipZ, L.bladeLen]);
    for (let i = steps; i >= 0; i--) {
        const t = (i / steps) * 0.90;
        const y = t * L.bladeLen;
        bladePts.push([evalCurveZ(t) - evalHalfW(t), y]);
    }

    const bladeGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(bladePts, L.bladeThickX, 0.006 * S, {
        axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
    })), 0.16);
    const bladeMesh = markNamedPart(makeMesh('weapon_katana_blade', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const edgePts = [];
    for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * 0.88;
        const y = t * L.bladeLen;
        edgePts.push([evalCurveZ(t) + evalHalfW(t) + 0.006 * S, y]);
    }
    edgePts.push([tipZ + 0.003 * S, L.bladeLen + 0.004 * S]);
    for (let i = steps; i >= 0; i--) {
        const t = (i / steps) * 0.88;
        const y = t * L.bladeLen;
        edgePts.push([evalCurveZ(t) + evalHalfW(t) * 0.18, y]);
    }

    const edgeGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(edgePts, L.bladeThickX * 0.54, 0.004 * S, {
        axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2
    })), 0.18);
    const edgeMesh = markNamedPart(makeMesh('weapon_blade_edge', edgeGeo, matEdge));
    edgeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(edgeMesh);
    edgeGeo.dispose();

    const spinePts = [];
    for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * 0.86;
        const y = t * L.bladeLen;
        spinePts.push([evalCurveZ(t) - evalHalfW(t) * 0.42, y]);
    }
    for (let i = steps; i >= 0; i--) {
        const t = (i / steps) * 0.86;
        const y = t * L.bladeLen;
        spinePts.push([evalCurveZ(t) - evalHalfW(t) - 0.006 * S, y]);
    }

    const spineGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(spinePts, L.bladeThickX * 0.78, 0.004 * S, {
        axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2
    })), 0.12);
    const spineMesh = markNamedPart(makeMesh('weapon_blade_spine', spineGeo, matSpine));
    spineMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const runeFracs = roleProfile.enableEnergyCore ? [0.16, 0.34, 0.52, 0.68] : [0.22, 0.44];
    const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)), 0.12);
    for (let i = 0; i < runeFracs.length; i++) {
        const t = runeFracs[i];
        const ry = bladeBaseY + t * L.bladeLen;
        const rz = evalCurveZ(t) - evalHalfW(t) * 0.18;
        for (const sx of [-1, 1]) {
            const rune = makeMesh(`blade_rune_${sx > 0 ? 'l' : 'r'}_${i}`, runeGeo, matGem, false);
            rune.scale.set(0.45, 1.45, 0.75);
            rune.position.set(sx * (L.bladeThickX * 0.5 + 0.002 * S), ry, rz);
            animGroup.add(rune);
        }
    }
    runeGeo.dispose();

    if (hasPommelTassel) {
        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, clawBotY - 0.012 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.007 * S, -0.062 * S, -0.012 * S], [0.014 * S, -0.132 * S, -0.020 * S]
        ], [0.014 * S, 0.022 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + L.bladeLen, tipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}