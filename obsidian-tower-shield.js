// Asset: obsidian_tower_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi volcanic obsidian tower shield with layered front armor, energy core, and ergonomic rear harness.
export const meta = {
    id: 'obsidian_tower_shield',
    name: 'Obsidian Tower Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'heavy_defense', 'energy_core'],
    sceneTags: ['weapon', 'shield', 'tower_shield', 'obsidian', 'volcanic', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 1.16, min: 0.94, max: 1.34, step: 0.06 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.74, step: 0.04 },
        hasSpikeCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Volcanic Bulwark', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.16, shieldWidth: 0.62, hasSpikeCrown: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Basalt Buckler', values: { rarity: 'rare', accentColor: '', shieldHeight: 0.94, shieldWidth: 0.50, hasSpikeCrown: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Obsidian Wall', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.34, shieldWidth: 0.74, hasSpikeCrown: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Magma Rift Aegis', values: { rarity: 'epic', accentColor: '#FF4D1A', shieldHeight: 1.22, shieldWidth: 0.64, hasSpikeCrown: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Fortress Pavise', values: { rarity: 'epic', accentColor: '#A371F7', shieldHeight: 1.10, shieldWidth: 0.70, hasSpikeCrown: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_warhammer', 'volcanic_paladin_knight', 'magma_forged_greatsword', 'obsidian_dungeon_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeFaceted, makeSkinnedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.94, 1.34, 1.16);
    const shieldWidth = clamp(options.shieldWidth, 0.48, 0.74, 0.62);
    const hasSpikeCrown = options.hasSpikeCrown !== undefined ? Boolean(options.hasSpikeCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldHeight, shieldWidth, hasSpikeCrown, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { obsidian: '#252932', trim: '#8E99A8', core: '#353C48', leather: '#4B3325', cloth: '#2F5FA8', glow: '#38B6FF' },
        epic: { obsidian: '#1E1C28', trim: '#6D5A88', core: '#2A2636', leather: '#3D2932', cloth: '#6D2E78', glow: '#B366FF' },
        legendary: { obsidian: '#1A1C22', trim: '#C8923E', core: '#2C303A', leather: '#523222', cloth: '#9E2A35', glow: '#FF6B1A' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hS = shieldHeight * S;
    const wS = shieldWidth * S;
    const backThick = 0.036 * S;
    const obsThick = 0.044 * S;
    const zBackCenter = 0.074 * S;
    const zBackRear = zBackCenter - backThick * 0.5;
    const zObsCenter = zBackCenter + backThick * 0.5 + obsThick * 0.5 - 0.008 * S;
    const zObsFront = zObsCenter + obsThick * 0.5;

    const L = strictLayout({
        S,
        hS,
        wS,
        halfH: hS * 0.5,
        halfW: wS * 0.5,
        backThick,
        obsThick,
        zBackCenter,
        zBackRear,
        zObsCenter,
        zObsFront,
        gripLen: 0.21 * S,
        rGrip: 0.023 * S,
        bossY: 0.02 * S,
        bossFrontZ: zObsFront + 0.042 * S,
        hasSpikeCrown: hasSpikeCrown ? 1 : 0
    });

    const matObsidian = makeMat('mat_shd_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.34, metalness: 0.16, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_shd_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_shd_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
    });
    const matLeather = makeMat('mat_shd_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_shd_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_shd_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shd_obsidian) matByName.mat_shd_obsidian.color.set(p.obsidian);
        if (matByName.mat_shd_trim) matByName.mat_shd_trim.color.set(p.trim);
        if (matByName.mat_shd_core) matByName.mat_shd_core.color.set(p.core);
        if (matByName.mat_shd_leather) matByName.mat_shd_leather.color.set(p.leather);
        if (matByName.mat_shd_cloth) matByName.mat_shd_cloth.color.set(p.cloth);
        if (matByName.mat_shd_gem) {
            matByName.mat_shd_gem.color.set(g);
            setDayEmissive(matByName.mat_shd_gem, g, 0.35);
            setNightEmissive(matByName.mat_shd_gem, g, 1.50);
        }
    });

    const hw = L.halfW;
    const hh = L.halfH;

    // 1. Primary Structural Backing Frame (Dark Iron Tower Silhouette)
    const backPts = [
        [0, hh],
        [hw * 0.72, hh * 0.94],
        [hw, hh * 0.74],
        [hw * 0.94, hh * 0.16],
        [hw * 0.80, -hh * 0.56],
        [hw * 0.44, -hh * 0.86],
        [0, -hh],
        [-hw * 0.44, -hh * 0.86],
        [-hw * 0.80, -hh * 0.56],
        [-hw * 0.94, hh * 0.16],
        [-hw, hh * 0.74],
        [-hw * 0.72, hh * 0.94]
    ];
    const backGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(backPts, L.backThick, 0.010 * S, {
        axis: 'z', cornerRadius: 0.026 * S, bevelSegments: 2
    }), 0.12);
    const backMesh = markNamedPart(makeMesh('shield_iron_backing', backGeo, matCore));
    backMesh.position.set(0, 0, L.zBackCenter);
    animGroup.add(backMesh);
    backGeo.dispose();

    // 2. Main Front Obsidian Monolith Slab (Inset cleanly inside backing silhouette)
    const obsPts = [
        [0, hh * 0.92],
        [hw * 0.65, hh * 0.86],
        [hw * 0.90, hh * 0.68],
        [hw * 0.84, hh * 0.14],
        [hw * 0.71, -hh * 0.52],
        [hw * 0.38, -hh * 0.80],
        [0, -hh * 0.92],
        [-hw * 0.38, -hh * 0.80],
        [-hw * 0.71, -hh * 0.52],
        [-hw * 0.84, hh * 0.14],
        [-hw * 0.90, hh * 0.68],
        [-hw * 0.65, hh * 0.86]
    ];
    const obsGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(obsPts, L.obsThick, 0.014 * S, {
        axis: 'z', cornerRadius: 0.020 * S, bevelSegments: 2
    }), 0.16);
    const obsMesh = markNamedPart(makeMesh('shield_obsidian_slab', obsGeo, matObsidian));
    obsMesh.position.set(0, 0, L.zObsCenter);
    animGroup.add(obsMesh);
    obsGeo.dispose();

    // 3. Stepped Layered Obsidian Cheek Armor Plates (Left & Right) + Lower Prow
    const wingThick = 0.026 * S;
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const wingPts = [
            [sx * hw * 0.28, hh * 0.56],
            [sx * hw * 0.78, hh * 0.62],
            [sx * hw * 0.72, hh * 0.10],
            [sx * hw * 0.60, -hh * 0.44],
            [sx * hw * 0.24, -hh * 0.34]
        ];
        if (sx < 0) wingPts.reverse();
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, wingThick, 0.008 * S, {
            axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
        }), 0.16);
        const wingMesh = makeMesh(`shield_obsidian_plate_${sideTag}`, wingGeo, matObsidian);
        wingMesh.position.set(0, 0, L.zObsFront + wingThick * 0.5 - 0.010 * S);
        animGroup.add(wingMesh);
        wingGeo.dispose();
    }

    const prowPts = [
        [0, -hh * 0.28],
        [hw * 0.44, -hh * 0.48],
        [hw * 0.28, -hh * 0.74],
        [0, -hh * 0.86],
        [-hw * 0.28, -hh * 0.74],
        [-hw * 0.44, -hh * 0.48]
    ];
    const prowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prowPts, 0.028 * S, 0.008 * S, {
        axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.16);
    const prowMesh = makeMesh('shield_lower_prow', prowGeo, matObsidian);
    prowMesh.position.set(0, 0, L.zObsFront + 0.006 * S);
    animGroup.add(prowMesh);
    prowGeo.dispose();

    // 4. Chunky Sculpted Metallic Trim: Brow Crown Arch, Shoulder Brackets, & Bottom Chape
    const browPts = [
        [0, hh * 1.03],
        [hw * 0.76, hh * 0.96],
        [hw * 1.03, hh * 0.76],
        [hw * 0.98, hh * 0.64],
        [hw * 0.68, hh * 0.81],
        [0, hh * 0.87],
        [-hw * 0.68, hh * 0.81],
        [-hw * 0.98, hh * 0.64],
        [-hw * 1.03, hh * 0.76],
        [-hw * 0.76, hh * 0.96]
    ];
    const browGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(browPts, 0.056 * S, 0.010 * S, {
        axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.15);
    const browMesh = markNamedPart(makeMesh('shield_brow_arch', browGeo, matTrim));
    browMesh.position.set(0, 0, L.zObsCenter + 0.008 * S);
    animGroup.add(browMesh);
    browGeo.dispose();

    const chapePts = [
        [0, -hh * 0.76],
        [hw * 0.48, -hh * 0.82],
        [hw * 0.46, -hh * 0.90],
        [0, -hh * 1.04],
        [-hw * 0.46, -hh * 0.90],
        [-hw * 0.48, -hh * 0.82]
    ];
    const chapeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chapePts, 0.058 * S, 0.010 * S, {
        axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.15);
    const chapeMesh = markNamedPart(makeMesh('shield_bottom_chape', chapeGeo, matTrim));
    chapeMesh.position.set(0, 0, L.zObsCenter + 0.008 * S);
    animGroup.add(chapeMesh);
    chapeGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, hh * 0.92, 0.058 * S, 0.014 * S, 2, 2.4));
        const rail = makeMesh(`shield_side_bumper_${tag}`, railGeo, matTrim);
        rail.position.set(sx * (hw * 0.88), -hh * 0.06, L.zObsCenter + 0.008 * S);
        rail.rotation.z = sx * 0.11;
        animGroup.add(rail);
        railGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.072 * S, 0.068 * S, 0.014 * S, 2, 2.4));
        const clasp = makeMesh(`shield_shoulder_clasp_${tag}`, claspGeo, matCore);
        clasp.position.set(sx * (hw * 0.94), hh * 0.52, L.zObsCenter + 0.012 * S);
        animGroup.add(clasp);
        claspGeo.dispose();
    }

    // 5. Recessed Central Boss Housing + Magma Fissure Accents + Rotating Core Pivot
    const bossBayDepth = 0.036 * S;
    const bossRecess = 0.018 * S;
    const bossBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        0.22 * S, 0.28 * S, bossBayDepth, 0.036 * S, bossRecess, 0.008 * S, { upAxis: '+z' }
    ), 0.14);
    const bossBay = markNamedPart(makeMesh('shield_boss_housing', bossBayGeo, matTrim));
    bossBay.position.set(0, L.bossY, L.zObsFront + bossBayDepth * 0.5 - 0.006 * S);
    animGroup.add(bossBay);
    bossBayGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.032 * S, 0.007 * S, 2, 2.4));
            const claw = makeMesh(`boss_claw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, clawGeo, matCore);
            claw.position.set(sx * 0.068 * S, L.bossY + sy * 0.088 * S, L.zObsFront + 0.026 * S);
            claw.rotation.z = -sx * sy * 0.42;
            animGroup.add(claw);
            clawGeo.dispose();
        }
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bossY, L.zObsFront + 0.032 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.054 * S, 0)), 0.18);
    coreGemGeo.scale(0.82, 1.24, 0.62);
    corePivot.add(makeMesh('shield_core_crystal', coreGemGeo, matGem, false));
    coreGemGeo.dispose();

    // Subtle Volcanic Magma Fissure Accents (Localized <= 8% surface area)
    for (const sx of [-1, 1]) {
        const fissureGeo = makeRoundedBox(0.014 * S, hh * 0.34, 0.012 * S, 0.004 * S, 2, 2.4);
        const fissure = makeMesh(`shield_magma_vein_${sx > 0 ? 'l' : 'r'}`, fissureGeo, matGem, false);
        fissure.position.set(sx * hw * 0.44, -hh * 0.06, L.zObsFront + 0.014 * S);
        fissure.rotation.z = sx * 0.08;
        animGroup.add(fissure);
        fissureGeo.dispose();
    }

    // 6. Upper Front Escutcheon Plate + 512px Volcanic Heraldry Decal
    const escW = hw * 0.66;
    const escH = hh * 0.24;
    const escGeo = bakeConvexEdgeHighlight(makeRoundedBox(escW, escH, 0.022 * S, 0.008 * S, 2, 2.4));
    const escMesh = markNamedPart(makeMesh('shield_heraldic_plate', escGeo, matCore));
    escMesh.position.set(0, hh * 0.56, L.zObsFront + 0.006 * S);
    animGroup.add(escMesh);
    escGeo.dispose();

    const crestMat = makeCanvasDecal('mat_shd_heraldry', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.obsidian;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.14, h * 0.64);
        ctx2d.lineTo(w * 0.36, h * 0.26);
        ctx2d.lineTo(w * 0.50, h * 0.52);
        ctx2d.lineTo(w * 0.64, h * 0.26);
        ctx2d.lineTo(w * 0.86, h * 0.64);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.trim;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.62);
        ctx2d.lineTo(w * 0.62, h * 0.78);
        ctx2d.lineTo(w * 0.50, h * 0.90);
        ctx2d.lineTo(w * 0.38, h * 0.78);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.28, transparent: false });
    mountSurfaceDecal('shield_front_heraldry_decal', escMesh, crestMat, [escW * 0.86, escH * 0.78], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Oversized Chunky Domed Rivets
    const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    const rivetCoords = [
        [-hw * 0.76, hh * 0.86], [0, hh * 0.94], [hw * 0.76, hh * 0.86],
        [-hw * 0.89, hh * 0.22], [hw * 0.89, hh * 0.22],
        [-hw * 0.82, -hh * 0.32], [hw * 0.82, -hh * 0.32],
        [-hw * 0.36, -hh * 0.84], [hw * 0.36, -hh * 0.84]
    ];
    for (let i = 0; i < rivetCoords.length; i++) {
        const [rx, ry] = rivetCoords[i];
        const riv = makeMesh(`shield_rivet_${i + 1}`, rivetGeo, matTrim);
        riv.position.set(rx, ry, L.zObsCenter + 0.036 * S);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 7. Structure Knob: Volcanic Obsidian Crown Spikes & Ground-Slam Pike
    if (hasSpikeCrown) {
        const spikeConfigs = [
            { name: 'crown_spike_center', x: 0, y: hh * 1.02, w: 0.068 * S, h: 0.155 * S, rz: 0 },
            { name: 'crown_spike_l', x: hw * 0.58, y: hh * 0.94, w: 0.056 * S, h: 0.125 * S, rz: -0.24 },
            { name: 'crown_spike_r', x: -hw * 0.58, y: hh * 0.94, w: 0.056 * S, h: 0.125 * S, rz: 0.24 }
        ];
        for (const sp of spikeConfigs) {
            const spGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [-sp.w * 0.5, -0.025 * S], [sp.w * 0.5, -0.025 * S], [sp.w * 0.22, sp.h * 0.58], [0, sp.h], [-sp.w * 0.22, sp.h * 0.58]
            ], 0.034 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.18);
            const spMesh = makeMesh(sp.name, spGeo, matObsidian);
            spMesh.position.set(sp.x, sp.y, L.zObsCenter + 0.006 * S);
            spMesh.rotation.z = sp.rz;
            animGroup.add(spMesh);
            spGeo.dispose();
        }

        const pikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.048 * S, 0.030 * S], [0.048 * S, 0.030 * S], [0.022 * S, -0.085 * S], [0, -0.175 * S], [-0.022 * S, -0.085 * S]
        ], 0.038 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.18);
        const pikeMesh = markNamedPart(makeMesh('shield_bottom_pike', pikeGeo, matObsidian));
        pikeMesh.position.set(0, -hh * 1.01, L.zObsCenter + 0.006 * S);
        animGroup.add(pikeMesh);
        pikeGeo.dispose();
    }

    // 8. Detailed Rear (-Z) Structural Spine, Ergonomic Grip at [0,0,0], Forearm Cushion & Straps
    const rearSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, hh * 1.44, 0.024 * S, 0.008 * S, 2, 2.4));
    const rearSpine = markNamedPart(makeMesh('shield_rear_spine', rearSpineGeo, matCore));
    rearSpine.position.set(0, 0, L.zBackRear - 0.004 * S);
    animGroup.add(rearSpine);
    rearSpineGeo.dispose();

    for (const sy of [-1, 1]) {
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(hw * 1.24, 0.056 * S, 0.020 * S, 0.006 * S, 2, 2.4));
        const rib = makeMesh(`shield_rear_crossrib_${sy > 0 ? 'top' : 'bot'}`, ribGeo, matCore);
        rib.position.set(0, sy * hh * 0.42, L.zBackRear - 0.003 * S);
        animGroup.add(rib);
        ribGeo.dispose();
    }

    // Ergonomic Vertical Grip Bar strictly centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'shield_grip_assembly'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Solid Structural Handle Brackets linking Grip Bar [0,0,0] into Rear Spine
    makeStrutBetween('grip_bracket_top', [0, gripRes.topY - 0.008 * S, 0], [0, gripRes.topY + 0.022 * S, L.zBackRear + 0.008 * S],
        [0.018 * S, 0.022 * S], matTrim, { embed: 0.012 * S, parent: animGroup });
    makeStrutBetween('grip_bracket_bot', [0, gripRes.pommelBottomY + 0.008 * S, 0], [0, gripRes.pommelBottomY - 0.022 * S, L.zBackRear + 0.008 * S],
        [0.018 * S, 0.022 * S], matTrim, { embed: 0.012 * S, parent: animGroup });

    // Padded Leather Forearm Cushion + Twin Buckled Arm Straps on -X Rear Side
    const padX = -hw * 0.34;
    const padGeo = makeRoundedBox(0.145 * S, 0.34 * S, 0.032 * S, 0.012 * S, 2, 2.5);
    const armPad = markNamedPart(makeMesh('shield_forearm_cushion', padGeo, matLeather));
    armPad.position.set(padX, 0.01 * S, L.zBackRear - 0.012 * S);
    animGroup.add(armPad);
    padGeo.dispose();

    for (const sy of [-1, 1]) {
        const strapY = sy * 0.095 * S;
        const strapPts = [
            [padX - 0.068 * S, strapY, L.zBackRear + 0.006 * S],
            [padX - 0.072 * S, strapY, L.zBackRear - 0.056 * S],
            [padX, strapY, L.zBackRear - 0.088 * S],
            [padX + 0.072 * S, strapY, L.zBackRear - 0.056 * S],
            [padX + 0.068 * S, strapY, L.zBackRear + 0.006 * S]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.016 * S, 16, 8, {
            profile: 'strap', aspect: 0.28, normalHint: [0, 1, 0]
        });
        animGroup.add(makeMesh(`shield_arm_strap_${sy > 0 ? 'upper' : 'lower'}`, strapGeo, matLeather));
        strapGeo.dispose();

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.044 * S, 0.016 * S, 0.005 * S, 2, 2.4));
        const buckle = makeMesh(`shield_strap_buckle_${sy > 0 ? 'upper' : 'lower'}`, buckleGeo, matTrim);
        buckle.position.set(padX - 0.066 * S, strapY, L.zBackRear - 0.044 * S);
        animGroup.add(buckle);
        buckleGeo.dispose();
    }

    // Asymmetric Rear Banner Tassel on +X Lower Side Ring (<= 0.14m Skinned Ribbon)
    const ringPos = [hw * 0.54, -hh * 0.42, L.zBackRear - 0.014 * S];
    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const tasselRing = makeMesh('shield_rear_ring', ringGeo, matTrim);
    tasselRing.position.set(ringPos[0], ringPos[1], ringPos[2]);
    animGroup.add(tasselRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [ringPos[0], ringPos[1] - 0.012 * S, ringPos[2]], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const tassel = makeSkinnedTube('shield_rear_tassel', [
        [0, 0, 0], [0.006 * S, -0.068 * S, -0.012 * S], [0.012 * S, -0.140 * S, -0.018 * S]
    ], [0.020 * S, 0.028 * S, 0.010 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 9. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.bossY, L.bossFrontZ + 0.025 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}