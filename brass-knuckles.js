// Asset: brass_knuckles | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi 4-ring brass knuckles with leather-wrapped palm grip, faceted steel strike bridge, and focal core gem.

export const meta = {
    id: 'brass_knuckles',
    name: 'Chunky Brass Knuckles',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core'],
    sceneTags: ['weapon', 'melee', 'knuckles', 'brawler', 'brass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        knuckleSpan: { type: 'number', group: 'proportion', default: 0.38, min: 0.32, max: 0.46, step: 0.02 },
        spikeStyle: { type: 'select', group: 'structure', default: 'studded', options: ['smooth', 'studded', 'spiked'] },
        hasWristTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Gilded Brawler Knuckles', values: { rarity: 'legendary', accentColor: '', knuckleSpan: 0.38, spikeStyle: 'studded', hasWristTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Street Boxer Brass', values: { rarity: 'rare', accentColor: '', knuckleSpan: 0.32, spikeStyle: 'smooth', hasWristTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Spiked Cestus', values: { rarity: 'legendary', accentColor: '', knuckleSpan: 0.46, spikeStyle: 'spiked', hasWristTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runic Ember Knuckles', values: { rarity: 'epic', accentColor: '#00E5FF', knuckleSpan: 0.40, spikeStyle: 'spiked', hasWristTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ironclad Enforcer', values: { rarity: 'epic', accentColor: '#FF9E2C', knuckleSpan: 0.36, spikeStyle: 'spiked', hasWristTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'aegis_kite_shield', 'spiked_war_gauntlet', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const knuckleSpan = clamp(options.knuckleSpan, 0.32, 0.46, 0.38);
    const spikeStyle = pick(options.spikeStyle, ['smooth', 'studded', 'spiked'], 'studded');
    const hasWristTassel = options.hasWristTassel !== undefined ? Boolean(options.hasWristTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, knuckleSpan, spikeStyle, hasWristTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { brass: '#B8C4D0', steel: '#DCE4EC', core: '#2E3440', grip: '#4A3222', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { brass: '#9E7BB5', steel: '#C4D0DC', core: '#232732', grip: '#3A2838', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { brass: '#D4A24C', steel: '#DCE4EC', core: '#2C313A', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanY = knuckleSpan * S;
    const ringPitch = spanY * 0.215;
    const rHoleY = ringPitch * 0.34;
    const rHoleZ = rHoleY * 1.12;
    const ringCenterZ = 0.068 * S;
    const uFrontMid = ringCenterZ + rHoleZ + 0.028 * S;
    const uFrontEnd = ringCenterZ + rHoleZ + 0.020 * S;
    const uRearMid = ringCenterZ - rHoleZ - 0.020 * S;
    const vOuter = 1.5 * ringPitch + rHoleY + 0.026 * S;
    const strikeTipZ = uFrontMid + (spikeStyle === 'spiked' ? 0.048 * S : spikeStyle === 'studded' ? 0.026 * S : 0.014 * S);

    const L = strictLayout({
        S,
        spanY,
        ringPitch,
        rHoleY,
        rHoleZ,
        ringCenterZ,
        uFrontMid,
        uFrontEnd,
        uRearMid,
        uGripJoin: -0.018 * S,
        vOuter,
        frameThickX: 0.056 * S,
        strikeThickX: 0.044 * S,
        gripHalfLen: vOuter - 0.022 * S,
        rGrip: 0.019 * S,
        palmBraceZ: -0.062 * S,
        bolsterY: vOuter + 0.014 * S,
        bayRecess: 0.008 * S,
        strikeTipZ
    });

    const matBrass = makeMat('mat_knk_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_knk_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matCore = makeMat('mat_knk_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_knk_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_knk_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_knk_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_knk_brass) matByName.mat_knk_brass.color.set(p.brass);
        if (matByName.mat_knk_steel) matByName.mat_knk_steel.color.set(p.steel);
        if (matByName.mat_knk_core) matByName.mat_knk_core.color.set(p.core);
        if (matByName.mat_knk_grip) matByName.mat_knk_grip.color.set(p.grip);
        if (matByName.mat_knk_tassel) matByName.mat_knk_tassel.color.set(p.tassel);
        if (matByName.mat_knk_gem) {
            matByName.mat_knk_gem.color.set(g);
            setDayEmissive(matByName.mat_knk_gem, g, 0.35);
            setNightEmissive(matByName.mat_knk_gem, g, 1.45);
        }
    });

    // Layer 1: Ergonomic palm grip bar centered at [0, 0, 0] + leather spiral wrap + palm-heel brace
    const gripProfile = [
        [0, -L.gripHalfLen],
        [L.rGrip * 0.92, -L.gripHalfLen],
        [L.rGrip * 1.05, -L.gripHalfLen * 0.55],
        [L.rGrip * 1.14, 0],
        [L.rGrip * 1.05, L.gripHalfLen * 0.55],
        [L.rGrip * 0.92, L.gripHalfLen],
        [0, L.gripHalfLen]
    ];
    const gripBarGeo = makeLatheProfile(gripProfile, 16);
    const gripBar = markNamedPart(makeMesh('palm_grip_bar', gripBarGeo, matCore));
    animGroup.add(gripBar);
    gripBarGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(
        (y) => {
            const t = Math.abs(y) / Math.max(0.001, L.gripHalfLen);
            return L.rGrip * (1.14 - 0.16 * t * t);
        },
        -L.gripHalfLen * 0.80,
        L.gripHalfLen * 0.80,
        { turns: 5.5, samples: 72, thickness: 0.0055 * S, width: 0.022 * S, embed: 0.0015 * S, profile: 'strap' }
    );
    const gripWrap = markNamedPart(makeMesh('palm_leather_wrap', wrapGeo, matGrip));
    animGroup.add(gripWrap);
    wrapGeo.dispose();

    const collarProfile = [
        [0, -0.016 * S],
        [L.rGrip * 1.38, -0.016 * S],
        [L.rGrip * 1.48, 0],
        [L.rGrip * 1.38, 0.016 * S],
        [0, 0.016 * S]
    ];
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile(collarProfile, 16), 0.12);
    for (const sy of [-1, 1]) {
        const collar = makeMesh(`palm_collar_${sy > 0 ? 'top' : 'bot'}`, collarGeo, matBrass);
        collar.position.set(0, sy * (L.gripHalfLen * 0.86), 0);
        animGroup.add(collar);
    }
    collarGeo.dispose();

    const braceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.uGripJoin + 0.014 * S, -L.vOuter * 0.90],
        [L.uGripJoin + 0.014 * S, -L.vOuter * 0.62],
        [L.palmBraceZ + 0.024 * S, -L.vOuter * 0.44],
        [L.palmBraceZ + 0.024 * S, L.vOuter * 0.44],
        [L.uGripJoin + 0.014 * S, L.vOuter * 0.62],
        [L.uGripJoin + 0.014 * S, L.vOuter * 0.90],
        [L.palmBraceZ + 0.012 * S, L.vOuter * 0.72],
        [L.palmBraceZ, L.vOuter * 0.34],
        [L.palmBraceZ, -L.vOuter * 0.34],
        [L.palmBraceZ + 0.012 * S, -L.vOuter * 0.72]
    ], L.frameThickX * 0.84, 0.007 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.12);
    const palmBrace = markNamedPart(makeMesh('palm_heel_brace', braceGeo, matBrass));
    animGroup.add(palmBrace);
    braceGeo.dispose();

    const cushionGeo = makeRoundedBox(L.frameThickX * 0.68, L.vOuter * 0.62, 0.022 * S, 0.008 * S, 2, 2.5);
    const palmCushion = markNamedPart(makeMesh('palm_heel_cushion', cushionGeo, matGrip));
    palmCushion.position.set(0, 0, L.palmBraceZ - 0.005 * S);
    animGroup.add(palmCushion);
    cushionGeo.dispose();

    // Layer 2: Sculpted 4-hole brass knuckle chassis + inner ring liners + web rivets
    const fingerCentersY = [-1.5, -0.5, 0.5, 1.5].map((m) => m * L.ringPitch);
    const fingerHoles = fingerCentersY.map((cy) => {
        const pts = [];
        for (let k = 0; k < 16; k++) {
            const ang = -(k / 16) * Math.PI * 2;
            pts.push([L.ringCenterZ + Math.cos(ang) * L.rHoleZ, cy + Math.sin(ang) * L.rHoleY]);
        }
        return pts;
    });

    const outerContour = [
        [L.uGripJoin, -L.vOuter],
        [L.uFrontEnd * 0.72, -L.vOuter],
        [L.uFrontEnd, -L.vOuter * 0.76],
        [L.uFrontMid, -L.ringPitch * 0.5],
        [L.uFrontMid, L.ringPitch * 0.5],
        [L.uFrontEnd, L.vOuter * 0.76],
        [L.uFrontEnd * 0.72, L.vOuter],
        [L.uGripJoin, L.vOuter],
        [L.uGripJoin, L.vOuter - 0.028 * S],
        [L.uRearMid, L.vOuter - 0.044 * S],
        [L.uRearMid, -(L.vOuter - 0.044 * S)],
        [L.uGripJoin, -(L.vOuter - 0.028 * S)]
    ];

    const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerContour, L.frameThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2, holes: fingerHoles
    }), 0.15);
    const mainFrame = markNamedPart(makeMesh('knuckle_main_frame', frameGeo, matBrass));
    animGroup.add(mainFrame);
    frameGeo.dispose();

    for (let i = 0; i < fingerCentersY.length; i++) {
        const cy = fingerCentersY[i];
        const linerPts = [];
        for (let k = 0; k < 18; k++) {
            const ang = (k / 18) * Math.PI * 2;
            linerPts.push([0, cy + Math.sin(ang) * (L.rHoleY + 0.002 * S), L.ringCenterZ + Math.cos(ang) * (L.rHoleZ + 0.002 * S)]);
        }
        const linerGeo = makeTaperedTube(linerPts, 0.0065 * S, 24, 8, { closed: true, profile: 'round' });
        animGroup.add(makeMesh(`finger_ring_liner_${i}`, linerGeo, matCore));
        linerGeo.dispose();
    }

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const webCentersY = [-L.ringPitch, 0, L.ringPitch];
    for (let w = 0; w < webCentersY.length; w++) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`finger_web_rivet_${w}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.frameThickX * 0.50), webCentersY[w], L.ringCenterZ + L.rHoleZ * 0.85);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Layer 3: Faceted steel striking bridge + upper/lower horn bolsters + recessed side emblem bays
    const strikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.uFrontEnd - 0.012 * S, -L.vOuter * 0.72],
        [L.uFrontEnd + 0.008 * S, -L.vOuter * 0.68],
        [L.uFrontMid + 0.014 * S, -L.ringPitch * 0.55],
        [L.uFrontMid + 0.014 * S, L.ringPitch * 0.55],
        [L.uFrontEnd + 0.008 * S, L.vOuter * 0.68],
        [L.uFrontEnd - 0.012 * S, L.vOuter * 0.72],
        [L.uFrontMid - 0.010 * S, L.ringPitch * 0.50],
        [L.uFrontMid - 0.010 * S, -L.ringPitch * 0.50]
    ], L.strikeThickX, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.16);
    const strikeBridge = markNamedPart(makeMesh('strike_bridge_plate', strikeGeo, matSteel));
    animGroup.add(strikeBridge);
    strikeGeo.dispose();

    for (const sx of [-1, 1]) {
        const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.spanY * 0.66, 0.022 * S, 0.004 * S, 2, 2.4));
        const cheek = makeMesh(`cheek_guard_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matCore);
        cheek.position.set(sx * (L.frameThickX * 0.50 + 0.003 * S), 0, L.uFrontMid - 0.012 * S);
        animGroup.add(cheek);
        cheekGeo.dispose();
    }

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThickX * 1.12, 0.044 * S, 0.112 * S, 0.012 * S, 2, 2.5));
    for (const sy of [-1, 1]) {
        const bolster = markNamedPart(makeMesh(`bolster_cap_${sy > 0 ? 'top' : 'bot'}`, bolsterGeo, matCore));
        bolster.position.set(0, sy * L.bolsterY, 0.022 * S);
        animGroup.add(bolster);
    }
    bolsterGeo.dispose();

    const crestMat = makeCanvasDecal('mat_knk_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.brass;
        for (let r = 0; r < 3; r++) {
            const ry = h * (0.28 + r * 0.22);
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.20, ry + 12);
            ctx2d.lineTo(w * 0.50, ry - 16);
            ctx2d.lineTo(w * 0.80, ry + 12);
            ctx2d.lineTo(w * 0.80, ry + 26);
            ctx2d.lineTo(w * 0.50, ry - 2);
            ctx2d.lineTo(w * 0.20, ry + 26);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.32 });

    const bayW = 0.016 * S;
    const bayH = L.vOuter * 0.56;
    const bayD = 0.036 * S;
    for (const sx of [-1, 1]) {
        const face = sx > 0 ? '+x' : '-x';
        const bayGeo = makeRecessedPanel(bayW, bayH, bayD, 0.005 * S, L.bayRecess, 0.003 * S, { upAxis: face });
        const bay = makeMesh(`side_emblem_bay_${sx > 0 ? 'l' : 'r'}`, bayGeo, matCore);
        bay.position.set(sx * (L.frameThickX * 0.42 + 0.004 * S), 0, L.palmBraceZ + 0.016 * S);
        animGroup.add(bay);
        bayGeo.dispose();

        mountSurfaceDecal(`knuckle_crest_decal_${sx > 0 ? 'l' : 'r'}`, bay, crestMat, [bayD * 0.68, bayH * 0.72], {
            face, insideRecess: true, recessDepth: L.bayRecess, surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // Layer 4: Structure knob (studded / spiked impact hardware on +Z strike bridge)
    if (spikeStyle === 'studded') {
        const studProfile = [
            [0, 0],
            [0.016 * S, 0],
            [0.017 * S, 0.008 * S],
            [0.012 * S, 0.018 * S],
            [0.005 * S, 0.022 * S],
            [0, 0.023 * S]
        ];
        const studGeo = bakeConvexEdgeHighlight(makeLatheProfile(studProfile, 8), 0.14);
        for (let i = 0; i < fingerCentersY.length; i++) {
            const cy = fingerCentersY[i];
            const zBase = (i === 1 || i === 2) ? L.uFrontMid + 0.006 * S : L.uFrontEnd + 0.008 * S;
            const stud = makeMesh(`knuckle_stud_${i}`, studGeo, matSteel);
            stud.position.set(0, cy, zBase);
            stud.rotation.x = Math.PI * 0.5;
            animGroup.add(stud);
        }
        studGeo.dispose();
    } else if (spikeStyle === 'spiked') {
        const spikeCollarProfile = [
            [0, 0],
            [0.018 * S, 0],
            [0.016 * S, 0.010 * S],
            [0, 0.010 * S]
        ];
        const spikeCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile(spikeCollarProfile, 8), 0.12);
        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.015 * S, 0.044 * S, 4)), 0.16);
        for (let i = 0; i < fingerCentersY.length; i++) {
            const cy = fingerCentersY[i];
            const zBase = (i === 1 || i === 2) ? L.uFrontMid + 0.005 * S : L.uFrontEnd + 0.007 * S;
            const col = makeMesh(`spike_collar_${i}`, spikeCollarGeo, matBrass);
            col.position.set(0, cy, zBase);
            col.rotation.x = Math.PI * 0.5;
            animGroup.add(col);

            const spk = makeMesh(`knuckle_spike_${i}`, spikeGeo, matSteel);
            spk.position.set(0, cy, zBase + 0.024 * S);
            spk.rotation.x = Math.PI * 0.5;
            spk.rotation.y = Math.PI * 0.25;
            animGroup.add(spk);
        }
        spikeCollarGeo.dispose();
        spikeGeo.dispose();
    }

    // Layer 5: Focal Energy Core on upper bolster crown + optional skinned wrist tassel
    const coreY = L.bolsterY + 0.026 * S;
    const coreZ = 0.032 * S;
    for (const sx of [-1, 1]) {
        const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.032 * S, 0.028 * S, 0.003 * S, 2, 2.4));
        const claw = makeMesh(`core_bezel_${sx > 0 ? 'l' : 'r'}`, clawGeo, matBrass);
        claw.position.set(sx * 0.020 * S, coreY - 0.004 * S, coreZ);
        animGroup.add(claw);
        clawGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), 0.14);
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    if (hasWristTassel || (roleProfile.enableTasselOrPlume && hasWristTassel)) {
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('pommel_lanyard_ring', ringGeo, matBrass);
        pommelRing.position.set(0, -(L.bolsterY + 0.022 * S), 0.008 * S);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -(L.bolsterY + 0.028 * S), 0.008 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.006 * S, -0.062 * S, -0.010 * S], [0.012 * S, -0.132 * S, -0.018 * S]
        ], [0.014 * S, 0.020 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, 0, L.strikeTipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}