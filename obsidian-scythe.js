// Asset: obsidian_scythe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi obsidian reaper scythe with sculpted crescent blade, socket cradle,
// dual spiral grips, core_pivot soul crystal, optional rear counter-spur & skinned tassel.

export const meta = {
    id: 'obsidian_scythe',
    name: 'Obsidian Reaper Scythe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'scythe', 'obsidian', 'reaper', 'polearm', 'dark_fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.62, min: 1.36, max: 1.86, step: 0.06 },
        bladeSpan: { type: 'number', group: 'proportion', default: 0.78, min: 0.58, max: 0.98, step: 0.05 },
        crestStyle: { type: 'select', group: 'structure', default: 'twin_spur', options: ['clean', 'twin_spur', 'crowned'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Soul Reaper', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.62, bladeSpan: 0.78, crestStyle: 'twin_spur', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stalker Short Scythe', values: { rarity: 'rare', accentColor: '', shaftLength: 1.38, bladeSpan: 0.60, crestStyle: 'clean', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Eclipse Sovereign Scythe', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.84, bladeSpan: 0.96, crestStyle: 'crowned', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Voidfire Night Scythe', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.68, bladeSpan: 0.82, crestStyle: 'crowned', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Crescent Harvester', values: { rarity: 'epic', accentColor: '#FF3B6B', shaftLength: 1.50, bladeSpan: 0.90, crestStyle: 'clean', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['shadow_reaper_cloak', 'obsidian_phylactery_lantern', 'cursed_obsidian_altar', 'soul_shard_crystal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.36, 1.86, 1.62);
    const bladeSpan = clamp(options.bladeSpan, 0.58, 0.98, 0.78);
    const crestStyle = pick(options.crestStyle, ['clean', 'twin_spur', 'crowned'], 'twin_spur');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, bladeSpan, crestStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { obsidian: '#1E2430', iron: '#3A424E', trim: '#9AA7B8', shaft: '#3A2E2A', grip: '#4A3628', cloth: '#2F5FA8', glow: '#38B6FF' },
        epic: { obsidian: '#211930', iron: '#3C364A', trim: '#8E74B8', shaft: '#33262E', grip: '#422C38', cloth: '#6A2E8A', glow: '#A371F7' },
        legendary: { obsidian: '#1A1724', iron: '#363A44', trim: '#D4A24C', shaft: '#3B2B24', grip: '#5A3A22', cloth: '#8E2438', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        shaftLen: shaftLength * S,
        yBot: -shaftLength * 0.44 * S,
        yTop: shaftLength * 0.56 * S,
        rShaft: 0.024 * S,
        rGrip: 0.028 * S,
        rCollar: 0.044 * S,
        bladeSpan: bladeSpan * S,
        bladeThickX: 0.044 * S,
        cradleThickX: 0.072 * S,
        offhandY: -0.32 * S,
        rCore: 0.042 * S,
        hasSpur: crestStyle !== 'clean',
        hasCrownRing: crestStyle === 'crowned'
    });

    const matObsidian = makeMat('mat_scythe_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.18, metalness: 0.22, hdrMetalness: 0.46,
        clearcoat: 0.38, clearcoatRoughness: 0.16
    });
    const matIron = makeMat('mat_scythe_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matTrim = makeMat('mat_scythe_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.55, hdrMetalness: 0.90
    });
    const matShaft = makeMat('mat_scythe_shaft', 'wood_natural', {
        color: pal.shaft, roughness: 0.72, metalness: 0.04, microKind: 'wood'
    });
    const matGrip = makeMat('mat_scythe_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matCloth = makeMat('mat_scythe_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_scythe_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scythe_obsidian) matByName.mat_scythe_obsidian.color.set(p.obsidian);
        if (matByName.mat_scythe_iron) matByName.mat_scythe_iron.color.set(p.iron);
        if (matByName.mat_scythe_trim) matByName.mat_scythe_trim.color.set(p.trim);
        if (matByName.mat_scythe_shaft) matByName.mat_scythe_shaft.color.set(p.shaft);
        if (matByName.mat_scythe_grip) matByName.mat_scythe_grip.color.set(p.grip);
        if (matByName.mat_scythe_cloth) matByName.mat_scythe_cloth.color.set(p.cloth);
        if (matByName.mat_scythe_core) {
            matByName.mat_scythe_core.color.set(g);
            setDayEmissive(matByName.mat_scythe_core, g, 0.35);
            setNightEmissive(matByName.mat_scythe_core, g, 1.45);
        }
    });

    const shaftGroup = markNamedPart(makeGroup('scythe_shaft_assembly'));
    animGroup.add(shaftGroup);

    const shaftPts = [
        [0, L.yBot, -0.022 * S],
        [0, L.yBot + 0.16 * S, -0.008 * S],
        [0, L.offhandY - 0.10 * S, 0],
        [0, 0, 0],
        [0, 0.24 * S, 0],
        [0, L.yTop - 0.28 * S, -0.026 * S],
        [0, L.yTop - 0.10 * S, -0.036 * S],
        [0, L.yTop + 0.02 * S, -0.014 * S]
    ];
    const shaftRadii = [
        L.rShaft * 0.92,
        L.rShaft * 1.02,
        L.rShaft * 1.00,
        L.rShaft * 1.02,
        L.rShaft * 1.02,
        L.rShaft * 1.10,
        L.rShaft * 1.24,
        L.rShaft * 1.32
    ];
    const shaftGeo = makeTaperedTube(shaftPts, shaftRadii, 22, 10, { capEnds: true });
    shaftGroup.add(markNamedPart(makeMesh('scythe_main_shaft', shaftGeo, matShaft)));
    shaftGeo.dispose();

    const makeBolsterGeo = (rIn, rOut, h) => makeLatheProfile([
        [0, -h * 0.5],
        [rIn, -h * 0.5],
        [rOut, -h * 0.28],
        [rOut * 1.08, 0],
        [rOut, h * 0.28],
        [rIn, h * 0.5],
        [0, h * 0.5]
    ], 12);

    const gripWrap1Geo = wrapRibbonOnSurface(L.rGrip, -0.12 * S, 0.12 * S, {
        turns: 5.5, samples: 44, thickness: 0.006 * S, width: 0.026 * S, embed: 0.003 * S, profile: 'strap'
    });
    shaftGroup.add(markNamedPart(makeMesh('scythe_primary_grip_wrap', gripWrap1Geo, matGrip)));
    gripWrap1Geo.dispose();

    const gripWrap2Geo = wrapRibbonOnSurface(L.rGrip * 0.98, L.offhandY - 0.11 * S, L.offhandY + 0.11 * S, {
        turns: 5.0, samples: 40, thickness: 0.006 * S, width: 0.025 * S, embed: 0.003 * S, profile: 'strap'
    });
    shaftGroup.add(markNamedPart(makeMesh('scythe_offhand_grip_wrap', gripWrap2Geo, matGrip)));
    gripWrap2Geo.dispose();

    const bolsterSpecs = [
        { name: 'grip_bolster_top', y: 0.135 * S, z: 0, rIn: L.rShaft * 0.95, rOut: L.rGrip * 1.34, h: 0.038 * S, mat: matTrim },
        { name: 'grip_bolster_mid', y: -0.135 * S, z: 0, rIn: L.rShaft * 0.95, rOut: L.rGrip * 1.32, h: 0.036 * S, mat: matTrim },
        { name: 'offhand_bolster_top', y: L.offhandY + 0.125 * S, z: 0, rIn: L.rShaft * 0.95, rOut: L.rGrip * 1.28, h: 0.032 * S, mat: matIron },
        { name: 'offhand_bolster_bot', y: L.offhandY - 0.125 * S, z: 0, rIn: L.rShaft * 0.95, rOut: L.rGrip * 1.34, h: 0.038 * S, mat: matTrim },
        { name: 'upper_neck_ring', y: L.yTop - 0.19 * S, z: -0.032 * S, rIn: L.rShaft * 1.05, rOut: L.rCollar * 1.02, h: 0.044 * S, mat: matTrim }
    ];
    for (const b of bolsterSpecs) {
        const bGeo = bakeConvexEdgeHighlight(makeBolsterGeo(b.rIn, b.rOut, b.h), 0.12);
        const bMesh = makeMesh(b.name, bGeo, b.mat);
        bMesh.position.set(0, b.y, b.z);
        shaftGroup.add(bMesh);
        bGeo.dispose();
    }

    const pommelY = L.yBot - 0.012 * S;
    const pommelZ = -0.024 * S;
    const pommelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.065 * S],
        [L.rShaft * 1.15, 0.062 * S],
        [L.rCollar * 1.04, 0.025 * S],
        [L.rCollar * 0.86, -0.030 * S],
        [L.rShaft * 0.60, -0.075 * S],
        [0, -0.095 * S]
    ], 12), 0.14);
    const pommelCap = markNamedPart(makeMesh('scythe_pommel_cap', pommelCapGeo, matIron));
    pommelCap.position.set(0, pommelY, pommelZ);
    shaftGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const pommelSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0.02 * S],
        [L.rShaft * 0.85, 0.01 * S],
        [L.rShaft * 0.55, -0.08 * S],
        [0, -0.19 * S]
    ], 6)), 0.18);
    const pommelSpike = markNamedPart(makeMesh('scythe_pommel_obsidian_spike', pommelSpikeGeo, matObsidian));
    pommelSpike.position.set(0, pommelY - 0.06 * S, pommelZ);
    shaftGroup.add(pommelSpike);
    pommelSpikeGeo.dispose();

    const headGroup = markNamedPart(makeGroup('scythe_head_assembly'));
    const headY = L.yTop;
    const headZ = -0.014 * S;
    headGroup.position.set(0, headY, headZ);
    animGroup.add(headGroup);

    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.088 * S, -0.105 * S],
        [0.065 * S, -0.085 * S],
        [0.145 * S, 0.025 * S],
        [0.120 * S, 0.118 * S],
        [0.015 * S, 0.165 * S],
        [-0.068 * S, 0.132 * S],
        [-0.108 * S, 0.042 * S]
    ], L.cradleThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.14);
    const cradleMesh = markNamedPart(makeMesh('scythe_socket_cradle', cradleGeo, matIron));
    headGroup.add(cradleMesh);
    cradleGeo.dispose();

    const cheekW = L.cradleThickX * 0.24;
    const cheekH = 0.125 * S;
    const cheekD = 0.132 * S;
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(cheekW, cheekH, cheekD, 0.012 * S, 2, 2.45), 0.14);
    const cheekL = markNamedPart(makeMesh('scythe_cradle_cheek_l', cheekGeo, matTrim));
    cheekL.position.set(L.cradleThickX * 0.44, 0.018 * S, 0.012 * S);
    headGroup.add(cheekL);
    const cheekR = markNamedPart(makeMesh('scythe_cradle_cheek_r', cheekGeo, matTrim));
    cheekR.position.set(-L.cradleThickX * 0.44, 0.018 * S, 0.012 * S);
    headGroup.add(cheekR);
    cheekGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    const rivetOffsets = [
        [0.082 * S, 0.048 * S],
        [-0.056 * S, 0.058 * S],
        [-0.042 * S, -0.055 * S]
    ];
    for (const [ry, rz] of rivetOffsets) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`cradle_rivet_${sx > 0 ? 'l' : 'r'}_${Math.round(ry * 1000)}`, rivetGeo, matObsidian);
            riv.position.set(sx * (L.cradleThickX * 0.56), ry, rz);
            headGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const crestDecalMat = makeCanvasDecal('mat_scythe_crest_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.14);
        ctx2d.lineTo(w * 0.72, h * 0.48);
        ctx2d.lineTo(w * 0.50, h * 0.86);
        ctx2d.lineTo(w * 0.28, h * 0.48);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.24);
        ctx2d.lineTo(w * 0.50, h * 0.76);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.32 });
    mountSurfaceDecal('scythe_crest_l', cheekL, crestDecalMat, [0.082 * S, 0.082 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: headGroup });
    mountSurfaceDecal('scythe_crest_r', cheekR, crestDecalMat, [0.082 * S, 0.082 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: headGroup });

    const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.042 * S, 0.115 * S],
        [0.052 * S, 0.115 * S],
        [0.022 * S, 0.245 * S],
        [-0.025 * S, 0.305 * S],
        [-0.056 * S, 0.210 * S]
    ], L.bladeThickX * 0.92, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16);
    headGroup.add(markNamedPart(makeMesh('scythe_crown_finial', finialGeo, matObsidian)));
    finialGeo.dispose();

    const sp = L.bladeSpan;
    const bladePts = [
        [0.04 * S, 0.105 * S],
        [sp * 0.22, 0.175 * S],
        [sp * 0.52, 0.162 * S],
        [sp * 0.80, 0.065 * S],
        [sp * 1.00, -0.155 * S],
        [sp * 0.86, -0.185 * S],
        [sp * 0.66, -0.055 * S],
        [sp * 0.42, 0.005 * S],
        [sp * 0.18, -0.032 * S],
        [0.03 * S, -0.045 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.014 * S, {
        axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
    }), 0.18);
    const mainBlade = markNamedPart(makeMesh('scythe_obsidian_blade', bladeGeo, matObsidian));
    headGroup.add(mainBlade);
    bladeGeo.dispose();

    const spineFramePts = [
        [0.03 * S, 0.118 * S],
        [sp * 0.24, 0.190 * S],
        [sp * 0.54, 0.174 * S],
        [sp * 0.72, 0.108 * S],
        [sp * 0.62, 0.088 * S],
        [sp * 0.44, 0.125 * S],
        [sp * 0.22, 0.132 * S],
        [0.03 * S, 0.072 * S]
    ];
    const spineFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spineFramePts, L.bladeThickX * 1.24, 0.008 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);
    headGroup.add(markNamedPart(makeMesh('scythe_blade_spine_guard', spineFrameGeo, matIron)));
    spineFrameGeo.dispose();

    const runeSpecs = [
        { z: sp * 0.24, y: 0.092 * S, rz: -0.16, w: 0.085 * S, h: 0.018 * S },
        { z: sp * 0.46, y: 0.088 * S, rz: 0.22, w: 0.095 * S, h: 0.017 * S },
        { z: sp * 0.68, y: 0.022 * S, rz: 0.56, w: 0.080 * S, h: 0.015 * S }
    ];
    for (const [idx, r] of runeSpecs.entries()) {
        if (!roleProfile.enableEnergyCore && idx > 0) continue;
        const rGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.18, r.h, r.w, 0.004 * S, 2, 2.3), 0.10);
        const rMesh = makeMesh(`scythe_blade_rune_${idx + 1}`, rGeo, matCore, false);
        rMesh.position.set(0, r.y, r.z);
        rMesh.rotation.x = r.rz;
        headGroup.add(rMesh);
        rGeo.dispose();
    }

    const dorsalShardSpecs = [
        { z: sp * 0.19, y: 0.188 * S, rx: -0.25, h: 0.082 * S, r: 0.020 * S },
        { z: sp * 0.36, y: 0.196 * S, rx: -0.42, h: 0.094 * S, r: 0.022 * S },
        { z: sp * 0.52, y: 0.172 * S, rx: -0.58, h: 0.072 * S, r: 0.018 * S }
    ];
    for (const [idx, sh] of dorsalShardSpecs.entries()) {
        const shGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.018 * S],
            [sh.r, 0],
            [sh.r * 0.55, sh.h * 0.58],
            [0, sh.h]
        ], 5)), 0.18);
        const shMesh = makeMesh(`scythe_dorsal_shard_${idx + 1}`, shGeo, matObsidian);
        shMesh.position.set(0, sh.y, sh.z);
        shMesh.rotation.x = sh.rx;
        headGroup.add(shMesh);
        shGeo.dispose();
    }

    if (L.hasSpur) {
        const spurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.06 * S, 0.085 * S],
            [-0.24 * S, 0.155 * S],
            [-0.31 * S, 0.075 * S],
            [-0.19 * S, 0.018 * S],
            [-0.06 * S, -0.025 * S]
        ], L.bladeThickX * 0.90, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.16);
        headGroup.add(markNamedPart(makeMesh('scythe_rear_counter_spur', spurGeo, matObsidian)));
        spurGeo.dispose();

        const spurCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleThickX * 0.96, 0.052 * S, 0.078 * S, 0.010 * S, 2, 2.4), 0.12);
        const spurCollar = makeMesh('scythe_spur_collar', spurCollarGeo, matTrim);
        spurCollar.position.set(0, 0.048 * S, -0.102 * S);
        headGroup.add(spurCollar);
        spurCollarGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', headGroup, [0, 0.025 * S, 0.018 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.14);
    corePivot.add(markNamedPart(makeMesh('scythe_soul_crystal', coreGemGeo, matCore, false)));
    coreGemGeo.dispose();

    const coreCageGeo = new THREE.TorusGeometry(L.rCore * 1.42, 0.008 * S, 6, 16);
    const coreCage = makeMesh('scythe_core_bezel_ring', coreCageGeo, matTrim);
    coreCage.rotation.y = Math.PI * 0.5;
    corePivot.add(coreCage);
    coreCageGeo.dispose();

    if (L.hasCrownRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', headGroup, [0, 0.025 * S, 0.018 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
            idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const haloRingGeo = new THREE.TorusGeometry(0.118 * S, 0.009 * S, 6, 20);
        const haloRing = markNamedPart(makeMesh('scythe_arcane_halo_ring', haloRingGeo, matTrim));
        haloRing.rotation.y = Math.PI * 0.5;
        ringPivot.add(haloRing);
        haloRingGeo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), 0.14);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const orb = makeMesh(`scythe_halo_node_${i + 1}`, nodeGeo, matCore, false);
            orb.position.set(0, Math.cos(ang) * 0.118 * S, Math.sin(ang) * 0.118 * S);
            ringPivot.add(orb);
        }
        nodeGeo.dispose();
    }

    if (L.hasSpur) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('scythe_pommel_ring', ringGeo, matTrim);
        pommelRing.position.set(0, pommelY - 0.045 * S, pommelZ - 0.028 * S);
        pommelRing.rotation.y = Math.PI * 0.5;
        shaftGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', shaftGroup, [0, pommelY - 0.055 * S, pommelZ - 0.036 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('scythe_soul_ribbon', [
            [0, 0, 0],
            [0.008 * S, -0.068 * S, -0.014 * S],
            [0.014 * S, -0.142 * S, -0.024 * S]
        ], [0.018 * S, 0.026 * S, 0.008 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, headY - 0.155 * S, headZ + L.bladeSpan], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(shaftGroup, { name: 'col_scythe_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(headGroup, { name: 'col_scythe_blade_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}